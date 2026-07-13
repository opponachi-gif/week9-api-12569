const express = require('express');
const app = express();

const users = [
    { id: 1, name: "Somchai" },
    { id: 2, name: "John" },
];

app.use(express.json())

app.get('/', (resq, res) => {
    // res.send('สวัสดีครับ');
    res.status(200).json({ message: "สวัสดีครับ" });
});

// ดึงข้อมูลผู้ใช้ทั้งหมด http://localhost:3000/api/users
app.get('/api/users', (req, res) => {
    res.status(200).json(users);
});

//1.ค้นหาแบบระบุพารามิเตอร์ http://localhost:3000/api/users/1
app.get('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find((u) => u.id === userId);
    res.status(200).json(user);
});

//2.การสร้างผู้ใช้ใหม่ http://localhost:3000/api/users
app.post('/api/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
    };

    users.push(newUser);
    res.status(201).json({
        message: "สร้างข้อมูลเรียบร้อย",
        data: newUser,
    })
});

//3.การแก้ไขผู้ใช้ http://localhost:3000/api/users/1
app.put('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index !== -1) {
        users[index].name = req.body.name;
        res.status(200).json({
            message: 'แก้ไขข้อมูลสำเร็จ',
            data: users[index]
        });
    } else {
        res.status(404).json({ message: 'ไม่พบรหัสผู้ใช้' });
    }
});

//4.ลบผู้ใช้ http://localhost:3000/api/users/2
app.delete('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index !== -1) {
        const deleted = users.splice(index, 1);
        res.status(200).json({
            message: 'ลบข้อมูลสำเร็จ',
            data: deleted[0]
        });
    } else {
        res.status(404).json({ message: 'ไม่พบผู้ใช้ที่ต้องการลบ' });
    }
});

app.listen(3000, () => {
    console.log(`Server running at http://localhost:${3000}`);
});