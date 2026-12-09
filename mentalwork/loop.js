// Headless play of the loop on placeholder "graphics": prints, after each action, what changed and where the player stands.
var M = require('./mechanism.js'), C = M.CONFIG;
function words(p) { return p >= 0.85 ? 'almost all' : p >= 0.6 ? 'most' : p >= 0.4 ? 'about half' : p >= 0.2 ? 'some' : p >= 0.08 ? 'few' : 'almost none'; }
function say(a) { return a === 'me' ? 'Me.' : a === 'both' ? 'Both of us.' : 'My partner.'; }
function status(g) { var c = M.card(g); return '[Card ' + (c.index + 1) + ' of ' + g.cards.length + ' | Act ' + (c.act + 1) + ' | ' + (c.parent ? 'has children' : 'no children at home') + ' | questions left ' + M.questionsLeft(g) + ' | read right ' + M.rightSoFar(g) + ' of ' + g.history.length + ']'; }
var g = M.newGame(42), plan = [['gifts', 'meals', 'bills'], ['kidsclothes', 'birthdays', 'meals'], ['gifts', 'groceries', 'housework'], ['gifts', 'birthdays', 'meals'], ['appointments', 'groceries', 'repairs'], ['meals', 'housework', 'appointments'], ['tradespeople', 'bills', 'meals'], ['groceries', 'appointments', 'housework']];
function simple(qa) { var w = 0, h = 0; qa.forEach(function (x) { if (x.answer === 'me') w++; else h++; }); return w > h ? 'wife' : 'husband'; }
console.log('SEED', g.seed, 'AIM: Tell the husband from the wife by asking who plans what at home.');
while (!g.over) {
  var c = M.card(g);
  console.log('\n' + status(g) + ' A stranger steps into the light. The deck: ' + M.allowedTasks(g).map(function (t) { return t.label; }).join(', '));
  plan[c.index].forEach(function (id) {
    if (M.allowedTasks(g).every(function (t) { return t.id !== id; })) id = M.allowedTasks(g)[0].id;
    var qa = M.ask(g, id), t = M.taskById(id);
    console.log('  ASK "' + t.q + '"  ->  "' + say(qa.answer) + '"   ' + status(g));
  });
  var call = simple(g.asked);
  var r = M.declare(g, call);
  console.log('  DECLARE ' + call.toUpperCase() + '  ->  the card turns: A ' + r.truth.toUpperCase() + '. ' + (r.right ? 'Right.' : 'Wrong.') + ' The answers pointed ' + (r.odds > 3 ? 'clearly to a wife' : r.odds > 1.2 ? 'a little to a wife' : r.odds < 1 / 3 ? 'clearly to a husband' : r.odds < 1 / 1.2 ? 'a little to a husband' : 'nowhere') + '.');
  r.asked.forEach(function (qa) { var t = M.taskById(qa.task), k = M.ANSWERS.indexOf(qa.answer); console.log('    ' + t.label + ', "' + say(qa.answer) + '": husbands say it ' + words(M.dist(t, 'husband')[k]) + ' of the time, wives ' + words(M.dist(t, 'wife')[k]) + '.'); });
  console.log('  ' + status(g));
  M.next(g);
  if (!g.over && M.card(g).act === 1 && M.card(g).index === 4) console.log('\n== A HECKLE: "Gifts and birthdays, everyone knows that is the wife. Ask about the everyday stuff!" Free time and The children are crossed out for Act 2. ==');
}
var v = M.verdict(g);
console.log('\nVERDICT: You read ' + v.right + ' of ' + v.total + ' right. Act 1 ' + v.acts[0].right + ' of 4; Act 2 ' + v.acts[1].right + ' of 4.');
console.log('Sharpest act: Act 1 ' + Math.round(v.acts[0].bestNoParent.accuracy * 100) + '% (' + v.acts[0].bestNoParent.tasks.join(', ') + '); Act 2 ' + Math.round(v.acts[1].bestNoParent.accuracy * 100) + '% (' + v.acts[1].bestNoParent.tasks.join(', ') + '); a coin ' + v.coin + '%.');
console.log('Leaned on: ' + v.leaned.map(function (l) { return M.taskById(l.task).label + ' x' + l.times + ' (' + Math.round(l.sharpness * 100) + ')'; }).join('; '));
