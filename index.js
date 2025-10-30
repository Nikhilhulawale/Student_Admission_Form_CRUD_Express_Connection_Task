const express = require('express');
const path = require('path');
const connectDB = require('./db/db');
const Student = require('./model/studentSchema');

const app = express();


connectDB();


app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.get('/', (req, res) => res.render('home'));

app.post('/saveform', async (req, res) => {
  try {
    const payload = {
      fullName: req.body.fullName,
      dob: req.body.dob,
      gender: req.body.gender,
      email: req.body.email,
      mobile: req.body.mobile,
      course: req.body.course,
      address: req.body.address
    };
    const s = new Student(payload);
    await s.save();
    res.redirect('/studentdata');
  } catch (err) {
    console.error('Save error:', err);
    
    res.status(500).send('<h3>Failed to save student. See server console for details.</h3>');
  }
});

app.get('/studentdata', async (req, res) => {
  try {
    const data = await Student.find().sort({ createdAt: -1 }).lean();
    res.render('studentdata', { data });
  } catch (err) {
    console.error('Fetch error:', err);
    res.status(500).send('Failed to fetch data');
  }
});
//edit 
app.get('/edit/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).lean();
    if (!student) return res.status(404).send('Not found');
    res.render('edit', { student });
  } catch (err) {
    console.error('Edit load error:', err);
    res.status(500).send('Failed to load record');
  }
});
//update
app.post('/updatestudent/:id', async (req, res) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, {
      fullName: req.body.fullName,
      dob: req.body.dob,
      gender: req.body.gender,
      email: req.body.email,
      mobile: req.body.mobile,
      course: req.body.course,
      address: req.body.address
    }, { runValidators: true });
    res.redirect('/studentdata');
  } catch (err) {
    console.error('Update error:', err);
    res.status(500).send('Failed to update');
  }
});
//delete
app.get('/delete/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/studentdata');
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).send('Failed to delete');
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running at http://127.0.0.1:${PORT}`));
