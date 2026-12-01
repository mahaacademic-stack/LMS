-- Remove the old 'proficient' value from competency_level enum
-- First, update any existing records that might have 'proficient' to 'securing'
UPDATE topics SET competency_level = 'securing' WHERE competency_level = 'proficient';
UPDATE student_progress SET current_competency = 'securing' WHERE current_competency = 'proficient';
UPDATE assessments SET competency_level = 'securing' WHERE competency_level = 'proficient';

-- Drop and recreate the enum with only the correct 5 values
ALTER TYPE competency_level RENAME TO competency_level_old;

CREATE TYPE competency_level AS ENUM ('emerging', 'developing', 'securing', 'consolidating', 'mastering');

-- Update topics table
ALTER TABLE topics 
  ALTER COLUMN competency_level TYPE competency_level USING competency_level::text::competency_level;

-- Update student_progress table (drop default first)
ALTER TABLE student_progress 
  ALTER COLUMN current_competency DROP DEFAULT;
  
ALTER TABLE student_progress 
  ALTER COLUMN current_competency TYPE competency_level USING current_competency::text::competency_level;
  
ALTER TABLE student_progress 
  ALTER COLUMN current_competency SET DEFAULT 'emerging'::competency_level;

-- Update assessments table
ALTER TABLE assessments 
  ALTER COLUMN competency_level TYPE competency_level USING competency_level::text::competency_level;

-- Drop the old enum
DROP TYPE competency_level_old;