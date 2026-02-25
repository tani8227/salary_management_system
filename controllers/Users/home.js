

export const homePage = async (req, res) => {

    if (req.user && req.user.role == 'admin') {
        return res.redirect('/api/v1/admin/dashboard');
    } else {
        return res.redirect('/api/v1/employee/dashboard')
    }
}