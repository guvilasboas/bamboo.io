"use client";

import { useState } from "react";
import { Badge } from "@/client/ui/elements/badge";
import { Button } from "@/client/ui/elements/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/client/ui/elements/card";
import { Input } from "@/client/ui/elements/input";

export default function Page() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <Badge variant="secondary" className="mb-2">
            Em breve
          </Badge>
          <CardTitle className="text-xl">Estamos quase lá</CardTitle>
          <CardDescription>
            Estamos preparando algo novo. Deixe seu e-mail para ser avisado
            quando lançarmos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <p className="text-center text-sm text-muted-foreground">
              Prontinho! Avisaremos <span className="font-medium text-foreground">{email}</span>{" "}
              quando estivermos no ar.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <Input
                type="email"
                required
                placeholder="seu@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <Button type="submit">Avisar quando lançar</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
