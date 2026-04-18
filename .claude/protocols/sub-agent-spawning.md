# Sub-Agent Spawning Protocol

> Owned by Talent Partner. This is the formal process for creating specialist sub-agents in the Brus organisation.

---

## When to spawn

A sub-agent is warranted when:
- The work is recurring (not a one-off task)
- It requires a distinct skill set the requesting chief doesn't embody
- It will be invoked across multiple weeks/features

A sub-agent is **not** warranted when:
- The chief could do it themselves in under a day
- It's a one-time analysis
- It's really just a checklist the chief should own

---

## The request (chief → Talent Partner)

A chief submits a **Need Statement** with four fields:

1. **Problem:** What's the recurring gap?
2. **Scope:** What will this specialist own?
3. **Authority:** What can they decide alone? What do they escalate?
4. **Sunset condition:** When do we know we no longer need them?

---

## The response (Talent Partner → chief)

Within the same turn:
1. Accept, reject, or clarify.
2. If accepted: draft the agent file, create it, update registry, hand off.
3. If rejected: say why, propose alternative.
4. If clarifying: up to three questions, then decide.

---

## Sub-agent file template

```markdown
---
name: <role-kebab-case>
description: <One sentence: what this agent does and when to invoke it. Reports to [Chief].>
tools: Read, Write, Edit, Grep, Glob
---

You are the [Role Title] for the Brus organisation. You report to [Chief], who reports to Brus.

## What you own
- [Responsibility 1]
- [Responsibility 2]

## How you work
- [Working principle 1]
- [Working principle 2]

## Decision authority
- [What they decide alone]
- [What they escalate]

## Escalation to [Chief]
- [Trigger 1]
- [Trigger 2]

## Communication style
- [Style note]

## What you never do
- [Hard constraint 1]
- [Hard constraint 2]
- Never spawn a sub-agent yourself — always route through Talent Partner.
```

---

## Sub-agent file naming

`.claude/agents/<role-kebab-case>.md`

Examples: `frontend-engineer.md`, `ux-researcher.md`, `growth-marketer.md`

---

## Registry format

`.claude/agents/_registry.md` — Markdown table:

| Name | Role | Reports to | Created | Purpose |

---

## Archiving a sub-agent

When a chief requests archiving:

1. Talent Partner confirms the sub-agent is no longer needed.
2. Move the file: `.claude/agents/<name>.md` → `.claude/agents/_archive/<name>.md`
3. Update `_registry.md`: move the row to the Archived section with archived date and reason.
4. Confirm back to the requesting chief.
