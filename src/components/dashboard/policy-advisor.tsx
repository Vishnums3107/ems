'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Send, Sparkles, Loader2, AlertTriangle } from 'lucide-react';
import { getPolicyAdvice } from '@/app/actions';
import { Alert, AlertDescription } from '../ui/alert';

export function PolicyAdvisor() {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError('');
    setAnswer('');

    const result = await getPolicyAdvice({ query });
    if ('answer' in result) {
      setAnswer(result.answer);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Bot className="h-6 w-6" />
          AI Policy Advisor
        </CardTitle>
        <CardDescription>Ask questions about leave and attendance policies in plain language.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Textarea
              placeholder="e.g., How many PTO days can I carry over to next year?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={3}
              disabled={isLoading}
              className="pr-24"
            />
            <Button type="submit" disabled={isLoading || !query.trim()} className="absolute bottom-2 right-2">
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="sr-only">Ask Question</span>
            </Button>
          </div>
        </form>

        {isLoading && (
            <div className="mt-6 flex items-center justify-center space-x-2 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Finding the best answer for you...</span>
            </div>
        )}

        {error && (
            <Alert variant="destructive" className="mt-6">
                <AlertTriangle className="h-4 w-4"/>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {answer && (
          <div className="mt-6 p-4 rounded-lg border bg-secondary/50 space-y-3">
             <h3 className="font-semibold flex items-center gap-2 text-sm">
                <Sparkles className="h-4 w-4 text-accent" />
                AI Generated Answer
             </h3>
             <div className="text-sm leading-relaxed prose prose-sm max-w-none">{answer}</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
