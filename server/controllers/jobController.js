const Job = require('../models/Job');

// GET /api/jobs — get all jobs for logged-in user
exports.getJobs = async (req, res) => {
  try {
    const { status, search, sort } = req.query;
    let query = { user: req.user.id };
    if (status && status !== 'all') query.status = status;
    if (search) query.$or = [
      { title:   { $regex: search, $options: 'i' } },
      { company: { $regex: search, $options: 'i' } },
      { location:{ $regex: search, $options: 'i' } },
    ];
    const sortOpt = sort === 'oldest' ? { appliedDate: 1 } : { appliedDate: -1 };
    const jobs = await Job.find(query).sort(sortOpt);
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/jobs/:id
exports.getJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user.id });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/jobs
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, user: req.user.id });
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/jobs/:id
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/jobs/:id
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ message: 'Application deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/jobs/stats
exports.getStats = async (req, res) => {
  try {
    const stats = await Job.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const result = { total: 0, applied: 0, interview: 0, offer: 0, rejected: 0, wishlisted: 0 };
    stats.forEach(s => { result[s._id] = s.count; result.total += s.count; });
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
