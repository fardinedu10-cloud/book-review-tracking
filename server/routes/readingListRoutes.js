const express = require("express");
const router = express.Router();
const {
    addOrUpdateStatus, getMyReadingList, updateStatus, removeFromList,
} = require("../controllers/readingListController");
const authMiddleware = require("../middleware/authMiddleware");

// Every reading-list route needs a login
router.use(authMiddleware);

router.post("/", addOrUpdateStatus);
router.get("/", getMyReadingList);
router.put("/:id", updateStatus);
router.delete("/:id", removeFromList);

module.exports = router;