export const roleLabels = {
  donor: 'Donor',
  volunteer: 'Volunteer',
  ngo: 'NGO',
};

export const validRoles = ['donor', 'volunteer', 'ngo'];

export const getDashboardPath = (role) => `/dashboard/${role}`;
