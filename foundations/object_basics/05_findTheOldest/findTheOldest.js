
const findTheOldest = function (people) {
  const currentYear = new Date().getFullYear();

  return people.reduce((oldest, person) => {
    const oldestDeathYear = oldest.yearOfDeath ?? currentYear;
    const personDeathYear = person.yearOfDeath ?? currentYear;

    const oldestAge = oldestDeathYear - oldest.yearOfBirth;
    const personAge = personDeathYear - person.yearOfBirth;

    return personAge > oldestAge ? person : oldest;
  });
};


// Do not edit below this line
module.exports = findTheOldest;