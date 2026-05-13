"use client";

import { useEffect, useMemo, useState } from "react";
import { MetricCard } from "@/components/metric-card";
import { ModeSelector } from "@/components/mode-selector";
import { RangeList } from "@/components/range-list";
import { ResultPanel } from "@/components/result-panel";
import { StatsBar } from "@/components/stats-bar";
import {
  BET_RATIOS,
  DEFAULT_MODE,
  createEmptyStats,
  DEFAULT_BEGINNER_BET_RATIO,
} from "@/lib/constants";
import { evaluateSelection } from "@/lib/evaluator";
import { createRound } from "@/lib/round-generator";
import {
  createDefaultSettings,
  loadPersistedState,
  savePersistedState,
} from "@/lib/storage";
import { formatPercent, formatSignedPercent } from "@/lib/theory";
import { updateStats } from "@/lib/stats";
import type {
  EvaluationResult,
  Mode,
  RoundState,
  SettingsState,
  StatsState,
} from "@/types/game";

function createCalledRanks(count: number) {
  return Array.from({ length: count }, (_, index) => index + 1);
}

function ratioLabel(value: number) {
  return `${Math.round(value * 100)}% pot`;
}

function gradeBadge(result: EvaluationResult | null) {
  if (!result) {
    return "Ready";
  }

  switch (result.grade) {
    case "correct":
      return "Correct";
    case "under-defense":
      return "Too tight";
    case "over-defense":
      return "Too loose";
    case "line-mistake":
      return "Line off";
  }
}

export function RangeDefenseTrainer() {
  const [settings, setSettings] = useState<SettingsState>(createDefaultSettings);
  const [stats, setStats] = useState<StatsState>(createEmptyStats());
  const [round, setRound] = useState<RoundState>(() =>
    createRound(DEFAULT_MODE, DEFAULT_BEGINNER_BET_RATIO),
  );
  const [calledRanks, setCalledRanks] = useState<number[]>([]);
  const [result, setResult] = useState<EvaluationResult | null>(null);

  useEffect(() => {
    const persisted = loadPersistedState();
    const frameId = window.requestAnimationFrame(() => {
      setSettings(persisted.settings);
      setStats(persisted.stats);
      setRound(
        createRound(
          persisted.settings.mode,
          persisted.settings.beginnerBetRatio ?? DEFAULT_BEGINNER_BET_RATIO,
        ),
      );
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (!settings) {
      return;
    }

    savePersistedState(settings, stats);
  }, [settings, stats]);

  useEffect(() => {
    if (!result || !settings) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setRound(createRound(settings.mode, settings.beginnerBetRatio));
      setCalledRanks([]);
      setResult(null);
    }, settings.autoAdvanceMs);

    return () => window.clearTimeout(timeoutId);
  }, [result, settings]);

  const currentDefenseRate = useMemo(
    () => calledRanks.length / 10,
    [calledRanks],
  );

  const idealCalledRanks = createCalledRanks(round.targetDefenseCount);

  function handleModeChange(nextMode: Mode) {
    const nextSettings = { ...settings, mode: nextMode };
    setSettings(nextSettings);
    setRound(createRound(nextMode, nextSettings.beginnerBetRatio));
    setCalledRanks([]);
    setResult(null);
  }

  function handleToggle(rank: number) {
    setCalledRanks((current) => {
      if (result) {
        return current;
      }

      if (current.includes(rank)) {
        return current.filter((item) => item !== rank);
      }

      return [...current, rank].sort((a, b) => a - b);
    });
  }

  function handleSubmit() {
    const nextResult = evaluateSelection(round, { calledRanks });
    setResult(nextResult);
    setStats((current) => updateStats(current, round, nextResult));
  }

  function handleResetSelection() {
    setCalledRanks([]);
    setResult(null);
  }

  function handleSnapToTheory() {
    setCalledRanks(idealCalledRanks);
  }

  function handleNextRound() {
    setRound(createRound(settings.mode, settings.beginnerBetRatio));
    setCalledRanks([]);
    setResult(null);
  }

  function handleResetStats() {
    setStats(createEmptyStats());
  }

  const defenseGap = currentDefenseRate - round.mdf;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-5 px-4 py-5 md:px-6 md:py-6">
      <section className="rounded-[32px] border border-border bg-surface p-4 shadow-[0_20px_80px_rgba(0,0,0,0.22)] md:p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-accent">
                Poker Toy Game
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                Range Defense Trainer
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/78">
                Learn MDF by converting percentages into a clean call line:
                defend the top N hands, fold the rest.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start">
              <div className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted">
                {gradeBadge(result)}
              </div>
              <button
                type="button"
                onClick={handleResetStats}
                className="rounded-full border border-border px-4 py-2 text-sm text-muted transition hover:border-warn/40 hover:text-warn"
              >
                Reset stats
              </button>
            </div>
          </div>

          <ModeSelector mode={settings.mode} onChange={handleModeChange} />

          {settings.mode === "beginner" ? (
            <div className="rounded-2xl border border-border bg-background/18 p-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                Fixed bet size
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BET_RATIOS.map((ratio) => {
                  const active = ratio === settings.beginnerBetRatio;

                  return (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => {
                        const nextSettings = { ...settings, beginnerBetRatio: ratio };
                        setSettings(nextSettings);
                        setRound(createRound(nextSettings.mode, ratio));
                        setCalledRanks([]);
                        setResult(null);
                      }}
                      className={`rounded-full border px-3 py-2 text-sm transition ${
                        active
                          ? "border-accent/45 bg-accent/12 text-accent"
                          : "border-border text-muted hover:border-accent/20 hover:text-foreground"
                      }`}
                    >
                      {ratioLabel(ratio)}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
        <MetricCard label="Pot" value={`${round.potSize}`} />
        <MetricCard label="Bet" value={round.betLabel} />
        <MetricCard label="% Pot" value={round.betPercentLabel} tone="accent" />
        <MetricCard label="MDF" value={formatPercent(round.mdf)} tone="accent" />
        <MetricCard
          label="Bluff Ratio"
          value={formatPercent(round.bluffRatio)}
          tone="warn"
        />
        <MetricCard
          label="Defend"
          value={`${round.targetDefenseCount}/10`}
          tone="good"
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.18fr_0.82fr]">
        <RangeList
          range={round.range}
          calledRanks={calledRanks}
          idealCalledRanks={idealCalledRanks}
          onToggle={handleToggle}
        />

        <div className="flex flex-col gap-5">
          <section className="rounded-[28px] border border-border bg-surface-strong p-4 shadow-[0_18px_60px_rgba(0,0,0,0.2)]">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Live defense
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-border bg-background/20 p-3">
                <p className="text-xs text-muted">Current defense</p>
                <p className="mt-2 font-mono text-2xl">{calledRanks.length}/10</p>
              </div>
              <div className="rounded-2xl border border-border bg-background/20 p-3">
                <p className="text-xs text-muted">Gap vs MDF</p>
                <p className="mt-2 font-mono text-2xl">{formatSignedPercent(defenseGap)}</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-accent/20 bg-accent/8 p-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent">
                Theory
              </p>
              <p className="mt-2 text-sm leading-6 text-foreground/88">
                MDF = Pot / (Pot + Bet). With 10 fixed hands, that becomes
                defend the top <span className="font-mono text-accent">{round.targetDefenseCount}</span>.
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={Boolean(result)}
                className="rounded-2xl bg-accent px-4 py-3 text-base font-semibold text-[#04131d] transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:bg-accent/45"
              >
                Submit defense line
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleSnapToTheory}
                  disabled={Boolean(result)}
                  className="rounded-2xl border border-border px-4 py-3 text-sm text-muted transition hover:border-accent/20 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Snap to theory
                </button>
                <button
                  type="button"
                  onClick={handleResetSelection}
                  className="rounded-2xl border border-border px-4 py-3 text-sm text-muted transition hover:border-warn/35 hover:text-warn"
                >
                  Reset selection
                </button>
              </div>
            </div>
          </section>

          {result ? (
            <ResultPanel
              mode={settings.mode}
              round={round}
              result={result}
              onNext={handleNextRound}
            />
          ) : (
            <section className="rounded-[28px] border border-dashed border-border bg-surface p-5 text-sm text-muted">
              Pick the hands you want to defend, then submit. Correct means the
              count is right and the line stays clean from the top down.
            </section>
          )}
        </div>
      </section>

      <StatsBar stats={stats} />
    </main>
  );
}
