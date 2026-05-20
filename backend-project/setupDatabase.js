const pool = require('./db');

const setupDatabase = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Users (
      userID INT PRIMARY KEY AUTO_INCREMENT,
      username VARCHAR(50) NOT NULL UNIQUE,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Cooperative (
      cooperativeCode VARCHAR(10) PRIMARY KEY,
      cooperativeName VARCHAR(100) NOT NULL,
      district VARCHAR(50) NOT NULL,
      chairperson VARCHAR(100) NOT NULL,
      pricePerKg DECIMAL(10,2) NOT NULL,
      handlingFee DECIMAL(10,2) NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    INSERT IGNORE INTO Cooperative
      (cooperativeCode, cooperativeName, district, chairperson, pricePerKg, handlingFee)
    VALUES
      ('TZM', 'Tuzamurane', 'Nyamagabe', 'Jean Udahemuka', 300.00, 20.00),
      ('IGN', 'Igenamigani', 'Nyaruguru', 'Marie Habimana', 250.00, 15.00),
      ('IMB', 'Imbaraga', 'Gisagara', 'Pierre Nkurunziza', 400.00, 30.00),
      ('UMU', 'Umurizi', 'Nyakechumba', 'Francine Uwamahoro', 350.00, 25.00)
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Farmer (
      farmerID INT PRIMARY KEY AUTO_INCREMENT,
      firstName VARCHAR(50) NOT NULL,
      lastName VARCHAR(50) NOT NULL,
      telephone VARCHAR(15) NOT NULL,
      village VARCHAR(50) NOT NULL,
      membershipDate DATE NOT NULL,
      cooperativeCode VARCHAR(10) NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (cooperativeCode) REFERENCES Cooperative(cooperativeCode) ON DELETE CASCADE ON UPDATE CASCADE,
      INDEX idx_farmer_cooperative (cooperativeCode)
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Delivery (
      deliveryID INT PRIMARY KEY AUTO_INCREMENT,
      farmerID INT NOT NULL,
      cooperativeCode VARCHAR(10) NOT NULL,
      cropType VARCHAR(50) NOT NULL,
      weightKg DECIMAL(10,2) NOT NULL,
      pricePerKg DECIMAL(10,2) NOT NULL,
      totalAmount DECIMAL(12,2) NOT NULL,
      deliveryDate DATE NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (farmerID) REFERENCES Farmer(farmerID) ON DELETE CASCADE ON UPDATE CASCADE,
      FOREIGN KEY (cooperativeCode) REFERENCES Cooperative(cooperativeCode) ON DELETE CASCADE ON UPDATE CASCADE,
      INDEX idx_delivery_farmer (farmerID),
      INDEX idx_delivery_cooperative (cooperativeCode),
      INDEX idx_delivery_date (deliveryDate)
    )
  `);
};

module.exports = setupDatabase;
