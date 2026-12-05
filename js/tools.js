const bookRaw = '   the little prince  ';
const sentence = 'JavaScript is fun and JavaScript is everywhere';
const phoneRaw = ' 599-12-34-56 ';
const postTitle = '  My First JavaScript Project ';

const book = bookRaw.trim();
const bookTitle = book[0].toUpperCase() + book.slice(1);
console.log(`===== ნაწილი 1 =====`);
console.log(`სათაური: ${bookTitle}`);
console.log(`ყდაზე: ${bookTitle.toUpperCase()}`);
console.log(`სიმბოლოები: ${book.length}`);


console.log(`===== ნაწილი 2 =====`);
console.log(`სიტყვები: ${sentence.split(' ').length}`);
console.log(`პირველი სიტყვა: ${sentence.split(' ')[0]}`);
console.log(`JavaScript გვხვდება: ${sentence.split('JavaScript').length - 1}-ჯერ`);
console.log(`მოკლედ: ${sentence.replaceAll('JavaScript', 'JS')}`);


const digits = phoneRaw.trim().replaceAll('-', '');
console.log(`===== ნაწილი 3 =====`);
console.log(`ციფრები: ${digits} (${digits.length})`);
console.log(`ფორმატით: +995 ${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7, 9)}`);
console.log(`დამალული: *** ** ** ${digits.slice(7, 9)}`);


const slug = postTitle.trim().toLowerCase().replaceAll(' ', '-');
console.log(`===== ნაწილი 4 =====`);
console.log(`slug: ${slug}`);
console.log(`ბმული: https://example.com/blog/${slug}`);


const post = prompt('დაწერე პოსტი:').trim();
console.log(`===== ნაწილი 5 =====`);
console.log(`სიმბოლოები: ${post.length} / 280`);
console.log(`დარჩა: ${280 - post.length}`);
console.log(`სიტყვები: ${post.split(' ').length}`);
console.log(`პრევიუ: ${post.slice(0, 20)}...`);
console.log(`ჰეშთეგი აქვს: ${post.includes('#')}`);
alert(`პოსტი მზადაა: ${post.length} სიმბოლო`);
