const path = require("path");
const { sequelize } = require("../config/sequelize")
const fs = require("fs");
const runMigrations = async ()=>{
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.createTable('SequelizeMeta', {
        name: {
            type: sequelize.Sequelize.STRING,
            allowNull: false,
            primaryKey: true,
        },
    }).catch(()=>{});

    const appliedMigrations = await queryInterface.sequelize.query(
        'SELECT name FROM "SequelizeMeta";',
        { type: sequelize.Sequelize.QueryTypes.SELECT }
    );
    
    const appliedMigrationNames = appliedMigrations.map(m => m.name);

    const migrationDir = path.join(__dirname);
    const files = fs
    .readdirSync(migrationDir)
    .filter(file => file.endsWith('.js') && !file.startsWith('runMigrations'));
    files.sort();

    for(const file of files){
       
        if(appliedMigrationNames.includes(file)){
            console.log(`Skipping already applied migration: ${file}`);
            continue;
        }
        const migration = require(path.join(migrationDir, file));
        console.log(`Applying migration: ${file}`);
        if(typeof migration.up === "function"){
             try {
            await queryInterface.sequelize.query(
                `INSERT INTO "SequelizeMeta" (name) VALUES (:name);`,
                {replacements: {name: file}}
            );
            console.log(`✅ Successfully applied migration: ${file}`);
        } catch (error) {
           console.error(`❌ Failed to apply migration: ${file}`, error);
           throw error;
       }
        } else {
      console.warn(
        `⚠️  Skipping invalid migration (no 'up' function): ${file}`
      );
    }
    }
}


module.exports =runMigrations;
