module.exports = (req, res, next) => {
    const { nim, nama, prodi } = req.body || {};

    if (!nim || !nama || !prodi) {
        return res.status(400).json({
            message: "NIM, nama, dan prodi wajib diisi."
        });
    }

    next();
};