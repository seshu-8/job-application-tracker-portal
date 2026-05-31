const router = require('express').Router();
const { getJobs, getJob, createJob, updateJob, deleteJob, getStats } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // all job routes are protected

router.get('/stats', getStats);
router.route('/').get(getJobs).post(createJob);
router.route('/:id').get(getJob).put(updateJob).delete(deleteJob);

module.exports = router;
