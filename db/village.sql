use BASELINE;

CREATE TABLE Villages(
    villageId UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    villageName VARCHAR(100),
    blockOrMandal VARCHAR(100),
    wardOrGp VARCHAR(100),
    createdBy VARCHAR(100),
    IsActive VARCHAR(3),
    stateId UNIQUEIDENTIFIER NOT NULL,
    districtId UNIQUEIDENTIFIER NOT NULL,
    createdOn DATETIME DEFAULT GETDATE(),
    modifiedOn DATETIME,
    modifiedBy VARCHAR(100),

    constraint villages_states_district
    FOREIGN KEY (stateId) REFERENCES dbo.states(stateId),
    constraint villages_states_districts
    FOREIGN KEY (districtId) REFERENCES dbo.districts (districtId)
) 
