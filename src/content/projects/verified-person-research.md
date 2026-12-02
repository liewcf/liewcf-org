---
title: Verified Person Research
summary: A Codex skill that produces cited, evidence-bounded professional background research without inventing missing facts.
repositoryUrl: https://github.com/liewcf/verified-person-research
categories:
  - Codex
  - Developer Tool
  - Research
featured: false
draft: false
---

## What it does

The skill turns a LinkedIn URL, or a name plus workplace context, into cited professional background research. Quick covers simple identity questions. Standard prepares a brief for a meeting, a speaker introduction, or a conversation with a founder. Deep covers an explicitly requested full career investigation.

## The problem

Professional-background research often starts with a thin or self-interested public record. A fluent summary can quietly merge names, repeat a subject's own claims as independent fact, or fill gaps with plausible detail that no opened source supports.

## Important decisions

The skill resolves the person's identity before researching their background. It checks that the evidence is about the same person and labels each claim as Confirmed, Probable, Self-reported, Inferred, or Unverified. In v0.2, matching professional records can establish that someone worked before earning a degree. The skill also checks conflicting accounts and attributes claims that come from an employer.

Quick and Standard use public professional sources in the current agent. Deep Research needs an explicit request, and using subagents requires separate permission. Results appear in chat by default. When you ask to save a report, v0.2 checks the resolved file path against the authorized location and requires approval before overwriting an existing report.

## Implementation

`SKILL.md` routes requests into Quick, Standard, or Deep Research. Bundled references define mode selection, evidence rules, report structure, and search tactics. The search playbook treats blocked or inaccessible pages as unavailable evidence, rejects search snippets as evidence, and directs the workflow toward independently accessible sources.

An offline validator checks the skill metadata, bundled references, evaluation inputs, and internal links. v0.2 adds six command-line regression tests for valid and malformed packages, including missing research modes and duplicate trigger queries.

## Verification evidence

The December 2026 verification record reports live citation checks in Quick, Standard, and sequential Deep Research, plus one Deep run using two pre-authorized subagents. The final installed Codex routing run matched all 30 fixture prompts.

The July v0.1 record covers 227 requirements and 49 evaluation cases. These are historical offline results.

## Limitations and status

The December checks used specific revisions of the skill installed in Codex. The interactive exchange where a user grants or declines permission to delegate remains untested. Thin evidence still produces a shorter answer. Hiring assessments, formal background checks, contact enrichment, surveillance, and protected-trait inference are outside the skill’s scope.

[Read the v0.2 release notes](https://github.com/liewcf/verified-person-research/blob/7707f378ba1ad5e0f726285099a375e35fee47b6/RELEASES.md#v02--research-routing-and-evidence-safeguards) · [Read the verification record](https://github.com/liewcf/verified-person-research/blob/7707f378ba1ad5e0f726285099a375e35fee47b6/VERIFICATION.md)
