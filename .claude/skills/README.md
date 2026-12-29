# Skills de diseño (solo de este proyecto)

Copiadas de estos commits el 2026-12-29. Nada de esto va en `~/.claude/skills`.

| Skill | Fuente | Commit | Licencia |
|---|---|---|---|
| `design-taste-frontend` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) `skills/taste-skill` | `033b4aa63209158a6a8dd90c8a20bc2e782efbca` | MIT |
| `emil-design-eng`, `improve-animations` | [emilkowalski/skills](https://github.com/emilkowalski/skills) `skills/` | `3ee2f065beba5b627beba0217d79d17b9c2a8423` | MIT |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `.claude/skills/impeccable` | `98b3a9d307d5e2477bac5fba66b557c8728bf3ad` | Apache-2.0 |

- De Taste está solo el texto (`SKILL.md`, `references/`, `subskills/`). Faltan `assets/`, `scripts/`,
  `library/` y `tools/`: pesan unos 120 MB, y los comandos `node <skill>/scripts/...` no corren sin ellos.
- De Impeccable no se instalaron los hooks de su `.claude/settings.json`. Su lanzador `scripts/impeccable`
  descarga un binario la primera vez que se usa.
