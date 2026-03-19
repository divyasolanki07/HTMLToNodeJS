const getHome = (req, res) => {
    res.render('food.ejs', { title: 'Home',css:['food.css','about.css']});
};

const about = (req, res) => {
    res.render('./pages/about.ejs', { title: 'About',css: ['about.css']});
};

const menu = (req, res) => {
    res.render('./pages/menu.ejs', { title: 'Menu',css: ['about.css']});
};

const stories = (req, res) => {
    res.render('./pages/blog.ejs' , { title: 'Stories',css: ['blog.css']});
};
const contact = (req, res) => {
    res.render('./pages/contact.ejs' , { title: 'Contact',css: ['contact.css']});
};
const booking = (req, res) => {
    console.log("Booking Page Accessed");
    res.render('./pages/booking' , { title: 'Booking',css: ['booking.css']});
};
const submitContact = (req, res) => {

    const { name, email, phone, date, time, person } = req.body;

    console.log("Booking Data:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Date:", date);
    console.log("Time:", time);
    console.log("Person:", person);

    res.render('pages/booking', {title: 'Booking', css: ['booking.css']});
};

module.exports = {getHome, about, menu, stories, contact, booking,submitContact};