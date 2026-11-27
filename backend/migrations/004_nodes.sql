CREATE TABLE nodes (
                       id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                       type       TEXT NOT NULL,
                       name       TEXT NOT NULL,
                       parent_id  UUID,
                       owner_id   UUID NOT NULL
);
