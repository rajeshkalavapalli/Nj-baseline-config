use BASELINE;


CREATE TABLE Users(
    userId UNIQUEIDENTIFIER  primary key DEFAULT  NEWID(),
    UserName VARCHAR(100),
    userEmail VARCHAR(100),
    phoneNumber VARCHAR(30),
    passwordHash VARCHAR(100),
    roleId UNIQUEIDENTIFIER ,
    isActive VARCHAR(3),
    CreatedOn DATETIME DEFAULT GETDATE(),
    CreatedBy VARCHAR(100),
    modifiedOn DATETIME,

    constraint fk_roles_users
        FOREIGN key (RoleId)  REFERENCES Roles (RoleId)

    
)