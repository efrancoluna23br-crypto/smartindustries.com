'use client';

// FIX: Added 'React' default import to use the 'React' namespace for types like React.FormEvent.
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useToast } from "../ui/use-toast";
import { LoaderCircle, Search, Link as LinkIcon } from "lucide-react";
import { MarkdownRenderer } from "../MarkdownRenderer";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

type Source = {
    web?: { uri: string; title: string };
    maps?: { uri: string; title: string };
};

export function GroundedSearch({ dict, commonDict }: { dict: any, commonDict: any }) {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [useLocation, setUseLocation] = useState(false);
    const [response, setResponse] = useState<{ text: string; sources: Source[] } | null>(null);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        setResponse(null);

        let location: GeolocationCoordinates | null = null;
        if (useLocation) {
            try {
                const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                    navigator.geolocation.getCurrentPosition(resolve, reject);
                });
                location = position.coords;
            } catch (error) {
                toast({
                    title: "Error de Ubicación",
                    description: "No se pudo obtener tu ubicación. La búsqueda continuará sin ella.",
                    variant: 'destructive',
                });
            }
        }

        try {
            const res = await fetch('/api/ai/grounded-search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query, location }),
            });

            if (!res.ok) {
                throw new Error('Failed to fetch search results');
            }

            const data = await res.json();
            setResponse(data);

        } catch (error) {
            toast({
                title: commonDict.error_title,
                description: commonDict.error_message,
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{dict.title}</CardTitle>
                <CardDescription>{dict.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="grid gap-4">
                    <div className="flex flex-col sm:flex-row gap-2">
                        <Input
                            id="query"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={dict.placeholder}
                            disabled={isLoading}
                        />
                         <Button type="submit" disabled={isLoading} className="sm:w-auto w-full">
                            {isLoading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                            {isLoading ? dict.searching : dict.button}
                        </Button>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="use-location" checked={useLocation} onCheckedChange={(checked) => setUseLocation(Boolean(checked))} />
                        <Label htmlFor="use-location" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {dict.use_location}
                        </Label>
                    </div>
                </form>

                {isLoading && (
                     <div className="mt-6 flex justify-center items-center">
                        <LoaderCircle className="h-12 w-12 animate-spin text-muted-foreground" />
                    </div>
                )}
                
                {response && (
                    <div className="mt-6 border-t pt-6">
                        <MarkdownRenderer content={response.text} />
                        {response.sources.length > 0 && (
                            <div className="mt-6">
                                <h4 className="font-semibold">{dict.sources}</h4>
                                <ul className="mt-2 list-disc list-inside text-sm">
                                    {response.sources.map((source, index) => {
                                        const sourceInfo = source.web || source.maps;
                                        return sourceInfo?.uri ? (
                                            <li key={index}>
                                                <a href={sourceInfo.uri} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                                    {sourceInfo.title || sourceInfo.uri}
                                                </a>
                                            </li>
                                        ) : null;
                                    })}
                                </ul>
                            </div>
                        )}
                    </div>
                )}

            </CardContent>
        </Card>
    );
}