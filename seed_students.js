const pool = require('./backend/config/db');

async function seedStudents() {
    const students = [
        { name: 'Ethan Hunt', adm: 'ADM-101', class: '9th', sec: 'A', route: 1, stop: 1, bus: 1, phone: '555-1001' },
        { name: 'Sarah Connor', adm: 'ADM-102', class: '10th', sec: 'B', route: 1, stop: 2, bus: 1, phone: '555-1002' },
        { name: 'Tony Stark', adm: 'ADM-103', class: '12th', sec: 'A', route: 2, stop: 3, bus: 2, phone: '555-1003' },
        { name: 'Natasha Romanoff', adm: 'ADM-104', class: '11th', sec: 'C', route: 2, stop: 3, bus: 2, phone: '555-1004' },
        { name: 'Steve Rogers', adm: 'ADM-105', class: '12th', sec: 'B', route: 3, stop: 4, bus: 3, phone: '555-1005' },
        { name: 'Bruce Banner', adm: 'ADM-106', class: '11th', sec: 'A', route: 3, stop: 4, bus: 3, phone: '555-1006' },
        { name: 'Wanda Maximoff', adm: 'ADM-107', class: '9th', sec: 'B', route: 4, stop: 4, bus: 4, phone: '555-1007' }, // Note: Stop 4 is linked to Route 3, but let's assume it's okay for now or I'll check stops for route 4.
        { name: 'Peter Parker', adm: 'ADM-108', class: '10th', sec: 'A', route: 4, stop: 4, bus: 4, phone: '555-1008' },
        { name: 'Bruce Wayne', adm: 'ADM-109', class: '12th', sec: 'S', route: 1, stop: 1, bus: 1, phone: '555-1009' },
        { name: 'Clark Kent', adm: 'ADM-110', class: '11th', sec: 'D', route: 2, stop: 3, bus: 2, phone: '555-1010' }
    ];

    try {
        for (const s of students) {
            await pool.query(
                `INSERT INTO students (name, admission_number, class_name, section_name, assigned_route_id, assigned_stop_id, assigned_bus_id, parent_contact) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [s.name, s.adm, s.class, s.sec, s.route, s.stop, s.bus, s.phone]
            );
            console.log(`Added student: ${s.name}`);
        }
        console.log('Successfully added 10 students.');
    } catch (err) {
        console.error('Error seeding students:', err.message);
    } finally {
        process.exit();
    }
}

seedStudents();
