import prisma from '../../prisma/context.js'


const getProfiles = async () => {
  return await prisma.profiles.findMany({
    where: {
      status: 'active', 
    },
    include: {
      user: true,
    },
  });
};

const getProfilesById = async (id) => {
  return await prisma.profiles.findUnique({
    where: {
      id_profiles: Number.parseInt(id),
    },
    include: {
      user: true,
    },
  });
};

const updateProfilesById = async (id, data) => {
  const profile = await prisma.profiles.update({
    where: {
      id_profiles: Number.parseInt(id),
    },
    data,
  });
  return profile.id_profiles;
};

const createProfiles = async (data) => {
  if (data.id_user) {
    const existingProfile = await prisma.profiles.findFirst({
      where: { id_user: data.id_user },
    });
    if (existingProfile) {
      throw new Error('Ya existe un perfil para este usuario');
    }
  }
  if (data.date_birthday) {
    data.date_birthday = new Date(data.date_birthday);
  }
  return await prisma.profiles.create({
    data,
  });
};


const deleteProfiles = async (id) => {
  return await prisma.profiles.update({
    where: {
      id_profiles: Number.parseInt(id),
    },
    data: {
      status: 'deleted', 
    },
  });
};


const getProfilesByUserId = async (id_user) => {
  return await prisma.profiles.findMany({
    where: {
      id_user: Number.parseInt(id_user),
      status: 'active', 
    },
    include: {
      user: true,
    },
  });
};

export {
    getProfiles,
    getProfilesById,
    updateProfilesById,
    createProfiles,
    deleteProfiles,
    getProfilesByUserId,
};