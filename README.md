# Learn Data

> **This repo is being retired.** The courses are moving to their own repos, which get every new stage:
> [learn_snowflake](https://github.com/marks-mentorships/learn_snowflake) (now Stages 0 to 14),
> [learn_ai_agents](https://github.com/marks-mentorships/learn_ai_agents) (now Stages 0 to 8) and
> [learn_terminal](https://github.com/marks-mentorships/learn_terminal).
> The copies here are no longer updated.

Free, hands-on courses that run in your terminal. You write the code, a checker runs it, and you fix it until it passes.

**Browse every lesson:** https://marks-mentorships.github.io/learn-data/

| # | Course | What you learn | Size |
|---|---|---|---|
| 1 | [Terminal](terminal/) | Navigate, files, pipes, PATH, Git and SSH. Mac or Windows (WSL). | 8 stages, 9 lessons, 25 exercises |
| 2 | [dbt](dbt/) | A dbt project on DuckDB, from your first model to production patterns. No cloud account. | 8 stages, 16 lessons, 34 exercises |
| 3 | [Airflow](airflow/) | Airflow 3 DAGs: scheduling, retries, branching, sensors, pools, dynamic tasks. | 4 stages, 10 lessons, 32 exercises |
| 4 | [Snowflake](snowflake/) | The Snowflake cloud data warehouse on your own trial account: architecture, warehouses and cost guardrails, roles and access control, loading data, data protection, streams, tasks and dynamic tables, dbt on Snowflake, governance, performance and Python. | 11 stages, 37 lessons, 49 exercises |
| 5 | [Working with AI Agents](ai-agents/) | How coding agents use context, rules and MCP, then build your own with the Anthropic SDK, from a first call to tools, the agent loop, guardrails and MCP. | 6 stages, 17 lessons, 16 exercises |

Take them in order. The dbt and Airflow courses assume you are comfortable in a terminal. The Snowflake course needs a free Snowflake trial account, and the AI agents course needs an Anthropic API key and reuses the Snowflake course's connection, so take Snowflake first.

## Start

```bash
git clone https://github.com/marks-mentorships/learn-data.git
cd learn-data/terminal   # or dbt, airflow, snowflake or ai-agents
```

Then follow that course's README. Each course is self-contained: its own CLI, its own Python environment, its own progress.

## The curriculum

[`curriculum.yaml`](curriculum.yaml) lists every stage, lesson and exercise of all five courses in one file. It is generated: each course CLI reads its own `<course>/curriculum.yaml`. To change the curriculum, edit the course file, then run:

```bash
uv run build.py   # rewrites curriculum.yaml and index.html, and fails on any missing lesson file
```

`index.html` is the GitHub Pages site.

## Tutor

A lesson link opens the lesson page. A small chat sits at the bottom right of that page and answers questions about it. Claude reads that lesson. The key stays on the server.

Deploy the repo to Netlify (`netlify.toml` publishes the repo root). In Site configuration, Environment variables, add `ANTHROPIC_API_KEY`, then redeploy. Do not commit the key.

## License

- Code (CLIs, verifiers, exercises, tests): [MIT](LICENSE)
- Lessons, hints, quizzes and drawings: [CC BY 4.0](docs/CONTENT-LICENSE.md)

## Credits

Written by [Mark Pham](https://github.com/MarkPhamm). The Airflow course and the shared course engine (the CLI and verifiers every course runs on) were co-written with Vu Trinh.
