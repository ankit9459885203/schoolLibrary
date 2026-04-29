const db = require('../../models');
const helper = require('../../utils/helper');

module.exports = {

    // ================== PRIVACY POLICY ==================

    // GET Privacy Policy
    privacy_policy: async (req, res) => {
        try {
            const data = await db.cms.findOne({ where: { type: 1 } });

            if (!data) {
                return helper.failed(res, "Privacy policy not found");
            }

            return res.status(200).json({
                message: "Privacy policy retrieved successfully.",
                data
            });

        } catch (error) {
            return helper.error(res, error.message);
        }
    },

    // UPDATE Privacy Policy
    privacypolicy: async (req, res) => {
        try {
            const { content } = req.body;

            if (!content) {
                return helper.failed(res, "Content is required");
            }

            const data = await db.cms.findOne({ where: { type: 1 } });

            if (!data) {
                return helper.failed(res, "Privacy policy not found");
            }

            await data.update({ content });

            return res.status(200).json({
                message: "Privacy policy updated successfully."
            });

        } catch (error) {
            return helper.error(res, error.message);
        }
    },


    // ================== ABOUT US ==================

    // GET About Us
    aboutus: async (req, res) => {
        try {
            const data = await db.cms.findOne({ where: { type: 2 } });

            if (!data) {
                return helper.failed(res, "About Us not found");
            }

            return res.status(200).json({
                message: "About Us retrieved successfully.",
                data
            });

        } catch (error) {
            return helper.error(res, error.message);
        }
    },

    // UPDATE About Us
    updateabout: async (req, res) => {
        try {
            const { content } = req.body;

            if (!content) {
                return helper.failed(res, "Content is required");
            }

            const data = await db.cms.findOne({ where: { type: 2 } });

            if (!data) {
                return helper.failed(res, "About Us not found");
            }

            await data.update({ content });

            return res.status(200).json({
                message: "About Us updated successfully."
            });

        } catch (error) {
            return helper.error(res, error.message);
        }
    },


    // ================== TERMS & CONDITIONS ==================

    // GET Terms
    term: async (req, res) => {
        try {
            const data = await db.cms.findOne({ where: { type: 3 } });

            if (!data) {
                return helper.failed(res, "Terms and Conditions not found");
            }

            return res.status(200).json({
                message: "Terms and Conditions retrieved successfully.",
                data
            });

        } catch (error) {
            return helper.error(res, error.message);
        }
    },

    // UPDATE Terms
    updateterm: async (req, res) => {
        try {
            const { content } = req.body;

            if (!content) {
                return helper.failed(res, "Content is required");
            }

            const data = await db.cms.findOne({ where: { type: 3 } });

            if (!data) {
                return helper.failed(res, "Terms and Conditions not found");
            }

            await data.update({ content });

            return res.status(200).json({
                message: "Terms and Conditions updated successfully."
            });

        } catch (error) {
            return helper.error(res, error.message);
        }
    }

};