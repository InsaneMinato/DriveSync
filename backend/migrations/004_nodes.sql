CREATE TABLE nodes (
                       id         UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
                       file_id    UUID,
                       type       TEXT NOT NULL,
                       name       TEXT NOT NULL,
                       parent_id  UUID,
                       owner_id   UUID NOT NULL
);
