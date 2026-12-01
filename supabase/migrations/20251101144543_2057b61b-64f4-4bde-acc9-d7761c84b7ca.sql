-- Update competency_level enum to include new values
ALTER TYPE competency_level ADD VALUE IF NOT EXISTS 'securing';
ALTER TYPE competency_level ADD VALUE IF NOT EXISTS 'consolidating';

-- Note: We cannot remove 'proficient' if it's already in use, so we'll keep it for backwards compatibility
-- The frontend will use the new values going forward