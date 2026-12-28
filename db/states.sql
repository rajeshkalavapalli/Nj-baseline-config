USE BASELINE;
GO

CREATE TABLE States (
    StateId     UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
    StateName   VARCHAR(100) NOT NULL,
    StateCode   VARCHAR(10)  NOT NULL,
    IsActive    VARCHAR(3)   NOT NULL DEFAULT 'YES',
    CreatedBy   VARCHAR(100) NULL,
    CreatedOn   DATETIME     NOT NULL DEFAULT GETDATE(),
    ModifiedBy  VARCHAR(100) NULL,
    ModifiedOn  DATETIME     NULL,

    CONSTRAINT UQ_States_StateName UNIQUE (StateName),
    CONSTRAINT UQ_States_StateCode UNIQUE (StateCode),
    CONSTRAINT CK_States_IsActive CHECK (IsActive IN ('YES', 'NO'))
);
GO

-- 28 states. StateCode is the code used on vehicle number plates.
INSERT INTO States (StateName, StateCode, CreatedBy)
VALUES
    ('Andhra Pradesh', 'AP', 'Admin'),
    ('Arunachal Pradesh', 'AR', 'Admin'),
    ('Assam', 'AS', 'Admin'),
    ('Bihar', 'BR', 'Admin'),
    ('Chhattisgarh', 'CG', 'Admin'),
    ('Goa', 'GA', 'Admin'),
    ('Gujarat', 'GJ', 'Admin'),
    ('Haryana', 'HR', 'Admin'),
    ('Himachal Pradesh', 'HP', 'Admin'),
    ('Jharkhand', 'JH', 'Admin'),
    ('Karnataka', 'KA', 'Admin'),
    ('Kerala', 'KL', 'Admin'),
    ('Madhya Pradesh', 'MP', 'Admin'),
    ('Maharashtra', 'MH', 'Admin'),
    ('Manipur', 'MN', 'Admin'),
    ('Meghalaya', 'ML', 'Admin'),
    ('Mizoram', 'MZ', 'Admin'),
    ('Nagaland', 'NL', 'Admin'),
    ('Odisha', 'OD', 'Admin'),
    ('Punjab', 'PB', 'Admin'),
    ('Rajasthan', 'RJ', 'Admin'),
    ('Sikkim', 'SK', 'Admin'),
    ('Tamil Nadu', 'TN', 'Admin'),
    ('Telangana', 'TG', 'Admin'),
    ('Tripura', 'TR', 'Admin'),
    ('Uttar Pradesh', 'UP', 'Admin'),
    ('Uttarakhand', 'UK', 'Admin'),
    ('West Bengal', 'WB', 'Admin');

-- 8 union territories
INSERT INTO States (StateName, StateCode, CreatedBy)
VALUES
    ('Andaman and Nicobar Islands', 'AN', 'Admin'),
    ('Chandigarh', 'CH', 'Admin'),
    ('Dadra and Nagar Haveli and Daman and Diu', 'DD', 'Admin'),
    ('Delhi', 'DL', 'Admin'),
    ('Jammu and Kashmir', 'JK', 'Admin'),
    ('Ladakh', 'LA', 'Admin'),
    ('Lakshadweep', 'LD', 'Admin'),
    ('Puducherry', 'PY', 'Admin');
GO
