USE BASELINE;

CREATE TABLE Roles(
        RoleId uniqueidentifier PRIMARY KEY DEFAULT NEWID(),
        RoleName VARCHAR(50) NOT NULL,
        RoleCode VARCHAR(100),
        IsActive VARCHAR(3) DEFAULT 'YES',
        CreatedBy VARCHAR(100),
        CreatedOn DATETIME, 
        ModifiedOn DATETIME,
        ModifiedBY VARCHAR(100)

)
