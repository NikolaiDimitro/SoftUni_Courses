function extractEmails(str) {

    let pattern = /(?<![A-Za-z0-9._-])(?<user>[A-Za-z0-9]+(?:[._-][A-Za-z0-9]+)*)@(?<host>[A-Za-z]+(?:-[A-Za-z]+)*(?:\.[A-Za-z]+(?:-[A-Za-z]+)*)+)(?![A-Za-z0-9_-])/g;
    let match = str.match(pattern);

    for (let email of match) {

        console.log(email);

    }
}
extractEmails('Please contact us at: support@github.com. Just send email to s.miller@mit.edu and j.hopking@york.ac.uk for more information.');
extractEmails('Many users @ SoftUni confuse email addresses. We @ Softuni.BG provide high-quality training @ home or @ class. -- steve.parker@softuni.de.');