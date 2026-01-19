'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from '@/lib/i18n';
import { generatePhishingEmail } from '@/app/actions';
import type { AiAssistedPhishingAutomationOutput } from '@/ai/flows/ai-assisted-phishing-tool';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  targetEmail: z.string().email('Please enter a valid email address.'),
  topic: z.string().min(3, 'Topic must be at least 3 characters.'),
  tone: z.enum(['formal', 'informal', 'friendly']),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiPhishingView() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AiAssistedPhishingAutomationOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      targetEmail: 'victim@example.com',
      topic: 'Urgent: Account Security Alert',
      tone: 'formal',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setResult(null);
    const response = await generatePhishingEmail(values);
    if (response.success) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: response.error,
      });
    }
    setIsLoading(false);
  };

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="font-headline">{t('aiPhishing')}</CardTitle>
        <CardDescription>{t('aiPhishingDescription')}</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="targetEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('targetEmail')}</FormLabel>
                  <FormControl>
                    <Input placeholder="victim@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('topic')}</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Unpaid invoice" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('tone')}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a tone" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="formal">{t('formal')}</SelectItem>
                      <SelectItem value="informal">{t('informal')}</SelectItem>
                      <SelectItem value="friendly">{t('friendly')}</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? t('generating') : t('generateEmail')}
            </Button>
          </form>
        </Form>
        <div className="space-y-4">
          {result && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold">{t('phishingEmailSubject')}</h3>
                  <p className="text-muted-foreground text-sm font-code">{result.subject}</p>
                </div>
                <div>
                  <h3 className="font-semibold">{t('phishingEmailBody')}</h3>
                  <Textarea readOnly value={result.body} className="h-32 mt-1 font-code text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold">{t('aiExplanation')}</h3>
                  <p className="text-muted-foreground text-sm">{result.explanation}</p>
                </div>
                 <div>
                  <h3 className="font-semibold">{t('aiRiskScore')}</h3>
                  <p className="text-accent font-bold text-lg">{result.riskScore}%</p>
                </div>
              </CardContent>
            </Card>
          )}
          {isLoading && (
             <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-accent"/>
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
