const AsyncHandler = ( apiRequestHandler ) => async (req, res, next) => {
    try {
        await apiRequestHandler(req, res, next);
    } catch (error) {
        res.status(error.code || 500).json({
            success: false,
            massage: error.massage,
        })
    }
}
export default AsyncHandler;