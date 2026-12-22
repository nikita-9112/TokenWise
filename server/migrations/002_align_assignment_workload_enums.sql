
BEGIN;

-- Update task type constraint
ALTER TABLE workload_lines
DROP CONSTRAINT workload_lines_task_type_check;

ALTER TABLE workload_lines
ADD CONSTRAINT workload_lines_task_type_check
CHECK (
  task_type IN (
    'chat',
    'classification_extraction',
    'summarisation',
    'code_generation',
    'rag_qa',
    'agentic'
  )
);

-- Update quality requirement constraint
ALTER TABLE workload_lines
DROP CONSTRAINT workload_lines_quality_requirement_check;

ALTER TABLE workload_lines
ADD CONSTRAINT workload_lines_quality_requirement_check
CHECK (
  quality_requirement IN (
    'must_stay_frontier',
    'good_enough',
    'cheapest_that_works'
  )
);

COMMIT;
