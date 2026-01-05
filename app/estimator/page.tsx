"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Loader2, Save, Check } from "lucide-react";
import { calculateEstimate, getUserProjects, saveEstimate } from "./actions";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EstimatorPage() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [result, setResult] = useState<{ estimatedCost: number; minCost: number; maxCost: number } | null>(null);
    const [projects, setProjects] = useState<{ id: string; title: string }[]>([]);
    const [selectedProjectId, setSelectedProjectId] = useState("");
    const [saved, setSaved] = useState(false);
    const router = useRouter();

    // Simple state to hold form data
    const [formData, setFormData] = useState({
        type: "",
        room: "",
    });

    useEffect(() => {
        // Fetch user projects on mount (if authenticated)
        getUserProjects().then(setProjects);

        // Check for pending estimate data
        const pendingData = localStorage.getItem("storm_estimator_pending");
        if (pendingData) {
            try {
                const parsed = JSON.parse(pendingData);
                setFormData(parsed.formData);
                setResult(parsed.result);
                setStep(parsed.step);
                // We keep it until saved or user navigates away/clears it
                // localStorage.removeItem("storm_estimator_pending"); 
            } catch (e) {
                console.error("Failed to parse pending estimate", e);
            }
        }
    }, []);

    const handleCalculate = async () => {
        setLoading(true);
        // Call server action
        const response: any = await calculateEstimate(formData);
        setLoading(false);

        if (response.success && response.data) {
            setResult(response.data);
            setStep(5);
        } else {
            alert("Error calculating estimate");
        }
    };

    const handleSave = async () => {
        if (!selectedProjectId) {
            alert("Please select a project");
            return;
        }
        setIsSaving(true);
        const res = await saveEstimate(selectedProjectId, formData, result);
        setIsSaving(false);
        if (res.success) {
            setSaved(true);
            setTimeout(() => {
                router.push("/portal/estimates");
            }, 1000);
        } else {
            alert("Failed to save");
        }
    };

    const updateForm = (key: string, val: string) => {
        setFormData(prev => ({ ...prev, [key]: val }));
        setStep(prev => prev + 1);
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6">
            <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-xl shadow-lg border p-8 relative">
                <Link href="/portal/dashboard" className="absolute top-4 left-4 text-sm text-zinc-500 hover:text-zinc-900">
                    Exit Estimator
                </Link>

                <div className="mb-8 mt-6">
                    <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
                        <span>Cost Estimator</span>
                        <span>Step {step} of 4</span>
                    </div>
                    <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-300" style={{ width: `${step * 25}%` }} />
                    </div>
                </div>

                <div className="min-h-[250px]">
                    {step === 1 && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                            <h2 className="text-2xl font-bold">What type of project is this?</h2>
                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <button onClick={() => updateForm('type', 'Renovation')} className="h-32 border rounded-lg hover:border-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all font-medium">
                                    Renovation
                                </button>
                                <button onClick={() => updateForm('type', 'New Build')} className="h-32 border rounded-lg hover:border-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all font-medium">
                                    New Build / Extension
                                </button>
                            </div>
                        </div>
                    )}
                    {step === 2 && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                            <h2 className="text-2xl font-bold">Select the room / area</h2>
                            <div className="grid grid-cols-3 gap-3 pt-4">
                                {['Kitchen', 'Bathroom', 'Basement', 'Living Room', 'Exterior', 'Other'].map((room) => (
                                    <button key={room} onClick={() => updateForm('room', room)} className="py-4 border rounded-lg hover:border-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
                                        {room}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {step >= 3 && step < 5 && (
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold">Confirm Details</h2>
                            <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-lg space-y-2">
                                <p><span className="font-semibold">Project Type:</span> {formData.type}</p>
                                <p><span className="font-semibold">Area:</span> {formData.room}</p>
                            </div>
                            <Button onClick={handleCalculate} disabled={loading} className="mt-4 px-6 py-2 w-full bg-zinc-900 text-white hover:bg-zinc-800">
                                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Calculating...</> : "Generate Estimate"}
                            </Button>
                        </div>
                    )}
                    {step === 5 && result && (
                        <div className="text-center space-y-6 animate-in fade-in">
                            <div>
                                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Estimate Ready</h2>
                                <p className="text-muted-foreground">Based on your inputs, the estimated cost is:</p>
                            </div>

                            <div className="py-6 bg-zinc-50 dark:bg-zinc-800/30 rounded-xl border border-dashed border-zinc-300">
                                <div className="text-4xl font-bold">${result.estimatedCost.toLocaleString()}</div>
                                <div className="text-sm text-muted-foreground mt-1">
                                    Range: ${result.minCost.toLocaleString()} - ${result.maxCost.toLocaleString()}
                                </div>
                            </div>

                            {projects.length > 0 ? (
                                <div className="space-y-3 pt-4 border-t">
                                    <p className="text-sm font-medium">Save this estimate to a project:</p>
                                    <div className="flex gap-2">
                                        <select
                                            className="flex-1 p-2 rounded border bg-zinc-50 dark:bg-zinc-800 text-sm"
                                            value={selectedProjectId}
                                            onChange={(e) => setSelectedProjectId(e.target.value)}
                                        >
                                            <option value="">Select a project...</option>
                                            {projects.map(p => (
                                                <option key={p.id} value={p.id}>{p.title}</option>
                                            ))}
                                        </select>
                                        <Button
                                            onClick={handleSave}
                                            disabled={isSaving || !selectedProjectId || saved}
                                            className="bg-lime-600 hover:bg-lime-700 text-white"
                                        >
                                            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                                            {saved ? " Saved" : " Save"}
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="pt-4 border-t">
                                    <p className="text-sm text-amber-600 mb-2">Login to save this estimate to your projects.</p>
                                    <button
                                        onClick={() => {
                                            localStorage.setItem("storm_estimator_pending", JSON.stringify({
                                                step: 5,
                                                formData,
                                                result
                                            }));
                                            router.push("/portal?from=/estimator");
                                        }}
                                        className="inline-block px-4 py-2 bg-zinc-900 text-white rounded text-sm hover:bg-zinc-800"
                                    >
                                        Login / Register
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {step > 1 && step < 5 && (
                    <div className="mt-8 pt-6 border-t flex justify-between">
                        <button onClick={() => setStep(step - 1)} className="text-sm text-muted-foreground hover:text-foreground flex items-center">
                            <ArrowLeft className="w-4 h-4 mr-1" /> Back
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}
