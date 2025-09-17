import * as profilesUsecase from './profiles.usecase.js';

export const getProfiles = async (req, res ) => {
    const profiles = await profilesUsecase.getProfiles();
    res.status(200).json(profiles);
}

export const getProfilesById = async (req, res ) => {
    const { id } = req.params;
    const profiles = await profilesUsecase.getProfilesById(id);
    res.status(200).json(profiles);
}

export const updateProfilesById = async (req, res ) => {
    const { id } = req.params;
    const data = req.body;
    const updatedId = await profilesUsecase.updateProfilesById(id, data);
    res.status(200).json({ id: updatedId });
}

export const createProfiles = async (req, res ) => {
    const data = req.body;
    try {
        const newProfile = await profilesUsecase.createProfiles(data);
        res.status(201).json(newProfile);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const deleteProfiles = async (req, res ) => {
    const { id } = req.params;
    const deletedProfile = await profilesUsecase.deleteProfiles(id);
    res.status(200).json(deletedProfile);
}
