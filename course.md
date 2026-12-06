# Learn Data: course list

Site: https://marks-mentorships.github.io/learn-data/

Take the courses in order. All five are full hands-on courses with lessons, exercises and a checker.

## 1. Terminal (hands-on)

Get comfortable in the shell: navigate, files, pipes, PATH, Git and SSH. Mac or Windows (WSL).
8 stages, 34 items.

## 2. dbt (hands-on)

Build a dbt project on DuckDB from your first model to tests, snapshots, macros and production patterns.
8 stages, 50 items.

## 3. Airflow (hands-on)

Write Airflow 3 DAGs: scheduling, retries, branching, sensors, pools, dynamic tasks and custom operators.
4 stages, 42 items.

## 4. Snowflake (hands-on)

Learn the Snowflake cloud data warehouse on your own trial account: architecture, warehouses and cost guardrails, roles and access control, loading data, VARIANT, FLATTEN and QUALIFY, data protection, streams, tasks and dynamic tables, dbt on Snowflake, governance, performance and Python.
11 stages, 86 items.

- Stage 0 — Orientation
  - What is Snowflake?
  - Snowflake architecture
  - Sign up and connect
  - Connect to your account (exercise)
  - Create the course objects (exercise)
  - Workspaces
  - Create the course workspace (exercise)
- Stage 1 — Compute and cost
  - Warehouses and credits
  - Size a warehouse (exercise)
  - Multi-cluster warehouses
  - Make the warehouse multi-cluster (exercise)
  - Add cost guardrails (exercise)
  - Query history
  - Find the slowest queries (exercise)
- Stage 2 — Access control
  - Roles and grants
  - Create a read-only role (exercise)
  - Least privilege
  - Grant read access to a schema (exercise)
  - Service users and key pairs
  - Create a service user (exercise)
- Stage 3 — Loading data
  - Stages and file formats
  - Create a file format and a stage (exercise)
  - Upload the raw files (exercise)
  - COPY INTO
  - Load the raw tables (exercise)
  - Find bad rows before loading (exercise)
  - Infer a schema from a file (exercise)
  - Snowpipe
- Stage 4 — Snowflake SQL
  - VARIANT and JSON
  - Load the order events (exercise)
  - Query a VARIANT column (exercise)
  - FLATTEN
  - Flatten the order items (exercise)
  - QUALIFY
  - Latest status per order (exercise)
- Stage 5 — Data protection
  - Time Travel
  - Restore deleted rows (exercise)
  - Undrop a table (exercise)
  - Fail-safe and retention
  - Set retention and use a transient table (exercise)
  - Zero-copy cloning
  - Clone a schema (exercise)
- Stage 6 — Pipelines inside Snowflake
  - Streams
  - Capture changes with a stream (exercise)
  - Tasks and task graphs
  - Apply the stream with a task (exercise)
  - Run a small task graph (exercise)
  - Dynamic tables
  - Create a dynamic table (exercise)
  - Slowly changing dimension with a dynamic table (exercise)
- Stage 7 — dbt on Snowflake
  - dbt on Snowflake: setup
  - Create the dbt role and service user (exercise)
  - Declare the sources and build staging (exercise)
  - Snowflake materializations in dbt
  - A permanent table on its own warehouse (exercise)
  - A dynamic table built by dbt (exercise)
  - An incremental model with merge (exercise)
  - CI on a zero-copy clone
  - Run dbt against a cloned CI schema (exercise)
  - dbt Projects on Snowflake
  - Deploy and run the project inside Snowflake (exercise)
  - Schedule the project with a task (exercise)
- Stage 8 — Governance
  - Masking policies
  - Mask the email column (exercise)
  - Row access policies
  - Filter orders by role (exercise)
  - Tags and classification
  - Mask a column through a tag (exercise)
  - Classify the customer table (exercise)
  - Data quality and lineage
- Stage 9 — Performance
  - Reading a query profile
  - Read a query's operator statistics (exercise)
  - Result cache, warehouse cache and metadata
  - Reuse a cached result (exercise)
  - Micro-partitions and clustering
  - Cluster a copy of the orders (exercise)
  - Search optimization and query acceleration
  - Add search optimization (exercise)
  - Estimate query acceleration (exercise)
- Stage 10 — Python in Snowflake
  - Python UDFs
  - Write a Python UDF (exercise)
  - Snowpark DataFrames and stored procedures
  - A Python stored procedure with Snowpark (exercise)
  - Run Snowpark from your laptop (exercise)
  - Notebooks in Workspaces
  - Push a notebook to the course workspace (exercise)

## 5. Working with AI Agents (hands-on)

Work with AI agents on data: how coding agents use context, rules and MCP, then build your own with the Anthropic SDK, from a first call to tools, the agent loop, guardrails and MCP.
6 stages, 33 items.

- Stage 0 — Working with agents
  - What is an AI agent?
  - Context, prompts and rules
  - Tools and MCP
  - Build a dbt model with an agent
  - Verify what the agent made
  - Safety and good habits
  - Cortex Code in Snowflake
- Stage 1 — Your first Claude calls
  - The Messages API
  - Your first call (exercise)
  - A system prompt for SQL (exercise)
  - Structured output with a forced tool
  - Parse a question into fields (exercise)
- Stage 2 — Tools
  - Tools Claude can call
  - Two Snowflake tools (exercise)
  - Describe the tools to Claude (exercise)
  - The tool use cycle
  - One tool round trip (exercise)
- Stage 3 — The agent loop
  - The agent loop
  - Loop until Claude is done (exercise)
  - Know why the loop stopped (exercise)
  - Errors and recovery
  - Turn tool errors into results (exercise)
- Stage 4 — Guardrails
  - Defense in depth
  - Allow only read-only SQL (exercise)
  - A read-only session with limits (exercise)
  - Budgets and approval
  - Stop at a token budget (exercise)
  - Ask before running a query (exercise)
- Stage 5 — MCP
  - MCP: hosts, clients and servers
  - A Snowflake MCP server (exercise)
  - An MCP client over stdio (exercise)
  - MCP in Claude Code, Cursor and Snowflake
  - An agent with MCP tools (exercise)
