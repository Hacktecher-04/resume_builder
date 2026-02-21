const Auth = require('../models/auth.model');
const mongoose = require('mongoose');
const { decrypt } = require('../services/encrypt.service');

/** 
 * @param {string} searchQuery 
 * @returns {Promise<Array>} 
 */
exports.findUsers = async (searchQuery) => {
    try {
        let query = {};

        if (searchQuery && searchQuery.trim() !== '') {
            const searchTerms = searchQuery.trim().split(/\s+/).map(term => new RegExp(term, 'i'));

            const orConditions = searchTerms.flatMap(regex => [
                { name: regex },
                { username: regex },
                { email: regex }
            ]);
            query = { $or: orConditions };
        }

        // Step 1: Get base users (Auth collection)
        const users = await Auth.find(query, { password: 0, __v: 0 }).lean();

        if (!users || users.length === 0) return [];

        // Step 2: Map user IDs
        const userIds = users.map(u => u._id);

        // Step 3: Fetch details from userdetails
        const userDetails = await mongoose.connection.collection('userdetails')
            .find({ user: { $in: userIds } }, { projection: { structuredResumeData: 0, createdAt: 0, aiResumeMarkdown: 0, encryptedFields: 0, __v: 0 } })
            .toArray();

        // Step 4: Attach details to each user and merge duplicates
        const mergedUsers = users.map(user => {
            const detailsForUser = userDetails.filter(d => d.user.toString() === user._id.toString());

            if (detailsForUser.length > 0) {
                // merge logic
                const merged = {};

                detailsForUser.forEach(detail => {
                    Object.keys(detail).forEach(key => {
                        if (["_id","user"].includes(key)) return; // skip ids

                        const value = detail[key];

                        // agar field pehle se hai aur same value hai => ignore
                        if (merged[key] && merged[key] === value) {
                            return;
                        }

                        // agar field pehle se hai aur value alag hai => array bana do
                        if (merged[key] && merged[key] !== value) {
                            if (!Array.isArray(merged[key])) {
                                merged[key] = [merged[key]];
                            }
                            if (!merged[key].includes(value)) {
                                merged[key].push(value);
                            }
                        } else {
                            merged[key] = value;
                        }
                    });
                });

                user.details = merged;
            } else {
                user.details = null;
            }

            return user;
        });

        return mergedUsers;

    } catch (error) {
        console.error('Error in findUsers service:', error);
        throw new Error('Failed to search for users.');
    }
};

/**
 * @param {string} userId 
 * @returns {Promise<Object>} 
 */
exports.getFullUserProfile = async (userId) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            throw new Error("Invalid user ID.");
        }

        const objectId = new mongoose.Types.ObjectId(userId);

        // 1. Base user data
        const user = await Auth.findById(objectId, { password: 0, __v: 0 }).lean();
        if (!user) throw new Error("User not found.");

        // 2. Get all userdetails
        const userDetails = await mongoose.connection.collection("userdetails")
            .find({ user: objectId }, { projection: { structuredResumeData: 0, createdAt: 0, aiResumeMarkdown: 0, encryptedFields: 0, __v: 0 } })
            .toArray();

        // --- MERGE DUPLICATES ---
        let mergedDetails = {};
        const seen = {}; // track unique arrays

        userDetails.forEach(detail => {
            Object.keys(detail).forEach(key => {
                if (["_id", "user"].includes(key)) return;

                let value = detail[key];

                if (value == null) return;

                // Already exists
                if (mergedDetails[key]) {
                    if (Array.isArray(mergedDetails[key])) {
                        // avoid duplicate in arrays
                        if (!mergedDetails[key].includes(value)) {
                            mergedDetails[key].push(value);
                        }
                    } else {
                        if (mergedDetails[key] !== value) {
                            mergedDetails[key] = [mergedDetails[key], value];
                        }
                    }
                } else {
                    mergedDetails[key] = value;
                }
            });
        });

        // 3. Get resumes of user
        const resumes = await mongoose.connection.collection("userResume")
            .find({ user: objectId }, { projection: { __v: 0 } })
            .toArray();

        const templates = await mongoose.connection.collection("resumeTemplates")
            .find({ templates: objectId }, { projection: { __v: 0 } })
            .toArray();

        const finalProfile = {
            ...user,
            details: mergedDetails || {},
            resumes: resumes || [],
            suggestions: {
                templates: templates || []
            }
        };

        return finalProfile;

    } catch (error) {
        console.error("Error in getFullUserProfile service:", error);
        throw new Error("Failed to get full profile.");
    }
};
