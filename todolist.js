const items = document.querySelectorAll('.n17-item');
const placeholders = document.querySelectorAll('.n17-placeholder');
let currentItem = null;
for (const item of items) {
    item.addEventListener('dragstart', dragstart);
    item.addEventListener('dragend', dragend);
}
for (const placeholder of placeholders) {
    placeholder.addEventListener('dragover', dragover);
    placeholder.addEventListener('dragenter', dragenter);
    placeholder.addEventListener('dragleave', dragleave);
    placeholder.addEventListener('drop', dragdrop);
}
function dragstart(event) {
    currentItem = event.target;
    event.target.classList.add('n17-hold');
    setTimeout(() => event.target.classList.add('n17-hide'), 0);
}
function dragend(event) {
    event.target.className = 'n17-item';
    currentItem = null;
}
function dragover(event) {
    event.preventDefault();
}
function dragenter(event) {
    if (event.target.classList.contains('n17-placeholder')) {
        event.target.classList.add('n17-hovered');
    }
}
function dragleave(event) {
    event.target.classList.remove('n17-hovered');
}
function dragdrop(event) {
    event.target.classList.remove('n17-hovered');
    const placeholder = event.target.closest('.n17-placeholder');
    if (placeholder) {
        placeholder.append(currentItem);
    }
}