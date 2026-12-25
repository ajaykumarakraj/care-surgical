import "dotenv/config";
import mysql from "mysql2/promise";(async()=>{const c=await mysql.createConnection({host:process.env.DB_HOST,port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD,multipleStatements:true});const name=(process.env.DB_NAME||"caresurgical").replace(/[^a-zA-Z0-9_]/g,"");await c.query(`CREATE DATABASE IF NOT EXISTS \`${name}\`; USE \`${name}\`;`);await c.query(`
CREATE TABLE IF NOT EXISTS admins(id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120) NOT NULL,email VARCHAR(190) NOT NULL UNIQUE,password_hash VARCHAR(255) NOT NULL,role ENUM('admin','manager') DEFAULT 'admin',is_active TINYINT(1) DEFAULT 1,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS categories(id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,name VARCHAR(150) NOT NULL,slug VARCHAR(190) NOT NULL UNIQUE,description TEXT,is_active TINYINT(1) DEFAULT 1,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS products(id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,category_id BIGINT UNSIGNED NULL,name VARCHAR(190) NOT NULL,slug VARCHAR(220) NOT NULL UNIQUE,sku VARCHAR(100),description TEXT,price DECIMAL(12,2) DEFAULT 0,stock INT UNSIGNED DEFAULT 0,image_url VARCHAR(500),is_active TINYINT(1) DEFAULT 1,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE SET NULL,INDEX(name),INDEX(sku)) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS enquiries(id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,product_id BIGINT UNSIGNED NULL,name VARCHAR(150) NOT NULL,phone VARCHAR(30) NOT NULL,email VARCHAR(190),message TEXT,quantity VARCHAR(80),status ENUM('new','contacted','quoted','converted','closed') DEFAULT 'new',created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE SET NULL,INDEX(status),INDEX(phone)) ENGINE=InnoDB;`);
await c.query(`
INSERT IGNORE INTO categories(name,slug,description) VALUES
('Gloves & Protection','gloves-protection','Gloves and protective disposables'),
('Syringes & Needles','syringes-needles','Syringes and disposable needles'),
('Dressings & Bandages','dressings-bandages','Cotton, gauze and bandages'),
('Surgical Essentials','surgical-essentials','Other medical and surgical essentials');
`);
const seedProducts = [
['Surgical Gloves','CS-GLO-001','Disposable gloves for routine clinical and surgical use.','gloves-protection'],
['Examination Gloves','CS-GLO-002','Everyday examination gloves for healthcare settings.','gloves-protection'],
['2 ml Syringe','CS-SYR-002','Sterile, single-use syringe for clinical requirements.','syringes-needles'],
['5 ml Syringe','CS-SYR-005','Single-use syringe supplied in bulk quantities.','syringes-needles'],
['10 ml Syringe','CS-SYR-010','Medical syringe for clinics, hospitals and care centres.','syringes-needles'],
['Cotton Roll','CS-COT-001','Absorbent cotton for medical dressing requirements.','dressings-bandages'],
['Gauze Roll','CS-GAU-001','Gauze dressing material for medical use.','dressings-bandages'],
['Cotton Bandage','CS-BAN-001','Bandage essentials for clinics and hospitals.','dressings-bandages'],
['Disposable Needles','CS-NEE-001','Single-use needles in commonly requested sizes.','syringes-needles'],
['Crepe Bandage','CS-BAN-002','Elastic support bandage for first-aid and clinical use.','dressings-bandages'],
['Micropore Tape','CS-TAP-001','Medical adhesive tape for dressing applications.','dressings-bandages'],
['Surgical Blade','CS-BLA-001','Sterile surgical blades for professional healthcare use.','surgical-essentials'],
['IV Set','CS-IVS-001','Infusion set for hospital and clinical supply.','surgical-essentials'],
['Urine Bag','CS-URI-001','Disposable urine collection bags for patient care.','surgical-essentials'],
['Disposable Apron','CS-APR-001','Protective disposable apron for healthcare staff.','gloves-protection'],
['Face Mask','CS-MAS-001','Disposable face masks for daily clinical use.','gloves-protection'],
['Disposable Shoe Cover','CS-SHO-001','Disposable shoe covers for clean clinical environments.','gloves-protection']
];
for (const [productName,sku,description,categorySlug] of seedProducts) {
 const [[category]] = await c.query('SELECT id FROM categories WHERE slug=? LIMIT 1',[categorySlug]);
 const slug=productName.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 await c.execute('INSERT IGNORE INTO products(category_id,name,slug,sku,description,price,stock) VALUES(?,?,?,?,?,0,0)',[category.id,productName,slug,sku,description]);
}
console.log("Database, tables and starter catalogue ready:",name);await c.end();})().catch(e=>{console.error(e);process.exit(1);});