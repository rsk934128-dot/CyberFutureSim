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
import { useTranslation } from '@/lib/i18n';
import { Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import { generateScenarioAction } from '@/app/actions';
import type { ScenarioEngineOutput } from '@/ai/flows/scenario-generator-flow';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  attackType: z.enum(['phishing', 'ransomware', 'insider-threat', 'supply-chain', 'quantum-breach']),
  targetIndustry: z.string().min(3, 'Target industry must be at least 3 characters.'),
  duration: z.coerce.number().int().min(10).max(100),
  difficulty: z.enum(['easy', 'medium', 'hard']),
});

type FormValues = z.infer<typeof formSchema>;

export default function GenerateScenarioPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ScenarioEngineOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      attackType: 'phishing',
      targetIndustry: 'Financial Services',
      duration: 50,
      difficulty: 'medium',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setResult(null);
    const response = await generateScenarioAction(values);
    if (response.success) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error Generating Scenario',
        description: response.error,
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">{t('generateNewScenario' as any)}</h1>
        <p className="text-muted-foreground mt-2">
          {t('generateNewScenarioDescription' as any)}
        </p>
      </div>
      <Card className="bg-card/50">
        <CardContent className="grid md:grid-cols-2 gap-8 p-6">
          <div>
            <h3 className="text-lg font-headline mb-4">{t('scenarioParameters' as any)}</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="attackType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('attackType')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an attack type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="phishing">{t('phishing' as any)}</SelectItem>
                          <SelectItem value="ransomware">{t('ransomware' as any)}</SelectItem>
                          <SelectItem value="insider-threat">{t('insiderThreat' as any)}</SelectItem>
                          <SelectItem value="supply-chain">{t('supplyChain' as any)}</SelectItem>
                          <SelectItem value="quantum-breach">{t('quantumBreach' as any)}</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="targetIndustry"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('targetIndustry')}</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Healthcare, Energy" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('duration')}</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="difficulty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('difficulty')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a difficulty" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="easy">{t('easy')}</SelectItem>
                          <SelectItem value="medium">{t('medium')}</SelectItem>
                          <SelectItem value="hard">{t('hard')}</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  {isLoading ? t('generating') : t('generate')}
                </Button>
              </form>
            </Form>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-headline">{t('scenarioBlueprint' as any)}</h3>
             {isLoading && (
              <div className="flex items-center justify-center h-full rounded-lg border border-dashed bg-card/40">
                  <Loader2 className="h-8 w-8 animate-spin text-accent"/>
              </div>
            )}
            {result && (
              <div className="space-y-4">
                <Card className="h-full">
                  <CardContent className="p-4">
                    <Textarea readOnly value={JSON.stringify(result.scenario, null, 2)} className="h-[28rem] font-code text-xs bg-muted/30" />
                  </CardContent>
                </Card>
                <div className="flex items-start gap-3 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-200/80">
                   <ShieldCheck className="h-5 w-5 flex-shrink-0 text-green-400" />
                   <p>
                    <span className="font-semibold text-green-300">Why This Is Safe:</span> This scenario is generated using abstract risk models and does not contain real-world attack instructions, code, or exploits. Its purpose is for training and risk awareness only. 
                    Policy version: {result.metadata.policyVersion}.
                   </p>
                </div>
              </div>
            )}
             {!isLoading && !result && (
              <div className="flex items-center justify-center h-full text-center text-muted-foreground rounded-lg border border-dashed bg-card/40 p-8">
                  <p>Generated scenario blueprint will appear here.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
