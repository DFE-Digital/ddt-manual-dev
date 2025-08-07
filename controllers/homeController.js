const homeController = {
  index: (req, res) => {
    res.render('index', {
      title: 'Service Manual',
      pageTitle: 'Welcome to the Service Manual'
    });
  }
};

module.exports = homeController; 