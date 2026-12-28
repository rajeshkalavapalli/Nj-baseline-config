-- Run states.sql before this file.
USE BASELINE;

CREATE TABLE Districts (
    DistrictId    UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
    DistrictName  VARCHAR(100) NOT NULL,
    StateId       UNIQUEIDENTIFIER NOT NULL,
    IsActive      VARCHAR(3)   NOT NULL DEFAULT 'YES',
    CreatedBy     VARCHAR(100) NULL,
    CreatedOn     DATETIME     NOT NULL DEFAULT GETDATE(),
    ModifiedBy    VARCHAR(100) NULL,
    ModifiedOn    DATETIME     NULL,

    CONSTRAINT FK_Districts_States
        FOREIGN KEY (StateId) REFERENCES States (StateId),
    -- Two states can have a district with the same name, but one state can't
    CONSTRAINT UQ_Districts_StateId_DistrictName UNIQUE (StateId, DistrictName),
    CONSTRAINT CK_Districts_IsActive CHECK (IsActive IN ('YES', 'NO'))
);
GO

INSERT INTO Districts (DistrictName, StateId, CreatedBy)
SELECT d.DistrictName, s.StateId, 'system'
FROM (VALUES
    ('Alluri Sitharama Raju'),
    ('Anakapalli'),
    ('Ananthapuramu'),
    ('Annamayya'),
    ('Bapatla'),
    ('Chittoor'),
    ('Dr. B. R. Ambedkar Konaseema'),
    ('East Godavari'),
    ('Eluru'),
    ('Guntur'),
    ('Kakinada'),
    ('Krishna'),
    ('Kurnool'),
    ('Markapuram'),
    ('NTR'),
    ('Nandyal'),
    ('Palnadu'),
    ('Parvathipuram Manyam'),
    ('Polavaram'),
    ('Prakasam'),
    ('Sri Potti Sriramulu Nellore'),
    ('Sri Sathya Sai'),
    ('Srikakulam'),
    ('Tirupati'),
    ('Visakhapatnam'),
    ('Vizianagaram'),
    ('West Godavari'),
    ('YSR Kadapa')
) AS d (DistrictName)
INNER JOIN States s ON s.StateCode = 'AP';

