"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { auditWebsite } from "@/app/actions";
import type { AuditWebsiteFromUrlOutput } from "@/ai/flows/audit-website-from-url";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, ListChecks, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import AnimatedCard from "./animated-card";

const formSchema = z.object({
  url: z.string().url("Por favor, introduce una URL válida (ej: https://example.com)"),
});

type FormData = z.infer<typeof formSchema>;

const getScoreColor = (score: number) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 50) return "bg-yellow-500";
    return "bg-red-500";
};

const ScoreCircle = ({ score }: { score: number }) => (
    <div className="relative w-24 h-24">
    <svg className="w-full h-full" viewBox="0 0 36 36">
        <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            className="text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        />
        <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            className={cn("transition-all duration-1000 ease-out", getScoreColor(score).replace('bg-', 'text-'))}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray={`${score}, 100`}
        />
    </svg>
    <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full">
        <span className="text-2xl font-bold text-headline">{score}</span>
    </div>
</div>
);


export default function AuditSection() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [report, setReport] = React.useState<AuditWebsiteFromUrlOutput | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
    },
  });

  const onSubmit = async (values: FormData) => {
    setIsLoading(true);
    setError(null);
    setReport(null);
    
    const result = await auditWebsite({ url: values.url });

    if (result.success) {
      setReport(result.report!);
    } else {
      setError(result.error!);
    }
    setIsLoading(false);
  };
  

  return (
    <section id="audit" className="py-16 sm:py-20 lg:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Analiza tu Web Gratis con IA</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Introduce la URL de tu sitio web y obtén un análisis instantáneo de SEO, rendimiento y diseño para descubrir oportunidades de mejora.
          </p>
        </div>

        <div className="mt-12 max-w-xl mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-start gap-4">
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <Input 
                        placeholder="https://tu-pagina-web.com" 
                        {...field}
                        className="h-12 text-base bg-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg" className="w-full sm:w-auto h-12 shrink-0">
                {isLoading ? (
                  <>
                    <span className="h-4 w-4 border-2 border-primary-foreground/50 border-t-primary-foreground rounded-full animate-spin mr-2"></span>
                    Analizando...
                  </>
                ) : "Analizar Ahora"}
              </Button>
            </form>
          </Form>
        </div>

        {error && (
            <div className="mt-12 max-w-3xl mx-auto">
                <Card className="bg-destructive/10 border-destructive/50 text-destructive">
                    <CardHeader className="flex-row items-center gap-4">
                        <AlertTriangle className="w-8 h-8"/>
                        <CardTitle>Ocurrió un Error</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>{error}</p>
                    </CardContent>
                </Card>
            </div>
        )}
        
        {report && (
           <div className="mt-12 grid gap-8 md:grid-cols-3">
              <AnimatedCard delay={0}>
                  <Card className="h-full">
                    <CardHeader className="items-center text-center">
                        <ScoreCircle score={report.seo.score} />
                        <CardTitle className="mt-4">SEO</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{report.seo.analysis}</p>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><ListChecks className="w-4 h-4 text-primary"/>Recomendaciones</h4>
                        <ul className="space-y-2 list-inside">
                            {report.seo.recommendations.map((rec, i) => <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 shrink-0"/><span>{rec}</span></li>)}
                        </ul>
                    </CardContent>
                  </Card>
              </AnimatedCard>
              <AnimatedCard delay={150}>
                  <Card className="h-full">
                    <CardHeader className="items-center text-center">
                        <ScoreCircle score={report.performance.score} />
                        <CardTitle className="mt-4">Rendimiento</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{report.performance.analysis}</p>
                         <h4 className="font-semibold mb-2 flex items-center gap-2"><ListChecks className="w-4 h-4 text-primary"/>Recomendaciones</h4>
                        <ul className="space-y-2 list-inside">
                            {report.performance.recommendations.map((rec, i) => <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 shrink-0"/><span>{rec}</span></li>)}
                        </ul>
                    </CardContent>
                  </Card>
              </AnimatedCard>
              <AnimatedCard delay={300}>
                  <Card className="h-full">
                    <CardHeader className="items-center text-center">
                        <ScoreCircle score={report.designAndUx.score} />
                        <CardTitle className="mt-4">Diseño y UX</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{report.designAndUx.analysis}</p>
                         <h4 className="font-semibold mb-2 flex items-center gap-2"><ListChecks className="w-4 h-4 text-primary"/>Recomendaciones</h4>
                        <ul className="space-y-2 list-inside">
                            {report.designAndUx.recommendations.map((rec, i) => <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 shrink-0"/><span>{rec}</span></li>)}
                        </ul>
                    </CardContent>
                  </Card>
              </AnimatedCard>
               <AnimatedCard delay={450} className="md:col-span-3">
                   <Card className="bg-primary/5 border-primary/20">
                       <CardHeader>
                           <CardTitle className="flex items-center gap-2"><Lightbulb className="text-primary"/>Resumen y Próximos Pasos</CardTitle>
                       </CardHeader>
                       <CardContent>
                           <p className="text-muted-foreground mb-6">{report.summary}</p>
                           <Button asChild>
                               <a href="#contact">Contactar a un Experto <ArrowRight className="ml-2"/></a>
                           </Button>
                       </CardContent>
                   </Card>
               </AnimatedCard>
           </div>
        )}

      </div>
    </section>
  );
}
