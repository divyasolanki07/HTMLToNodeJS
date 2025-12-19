const getHome = (req, res) => {
    res.render('food.ejs');
};

const about = (req, res) => {
    res.render('./pages/about.ejs');
};

const menu = (req, res) => {
    res.render('./pages/menu.ejs');
};

const stories = (req, res) => {
    res.render('./pages/blog.ejs');
};

const contact = (req, res) => {
    res.render('./pages/contact.ejs');
};
const booking = (req, res) => {
    console.log("Booking Page Accessed");
    res.render('./pages/booking');
};
// const submitContact = (req, res) => {
//     console.log("Booking Data:");
//     console.log(req.body);

//     res.render('pages/booking');
// };
const submitContact = (req, res) => {

    const { name, email, phone, date, time, person } = req.body;

    console.log("Booking Data:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Date:", date);
    console.log("Time:", time);
    console.log("Person:", person);

    res.render('pages/booking', { success: true });
};


module.exports = {getHome, about, menu, stories, contact, booking,submitContact};