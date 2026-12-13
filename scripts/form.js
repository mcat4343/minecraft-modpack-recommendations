document.getElementById("modpackForm").addEventListener(
    "submit",
    function (event)
{
    event.preventDefault();

    const name =
        document.getElementById("playerName").value;

    const experience =
        document.getElementById("experience").value;

    const favoritePack =
        document.getElementById("favoritePack").value;

    const summary =
        document.getElementById("summary");

    summary.classList.remove("d-none");

    summary.innerHTML = `
        <h3>Submission Received</h3>

        <p>
            Thank you, ${name}.
        </p>

        <p>
            Your favorite modpack is
            <strong>${favoritePack}</strong>.
        </p>

        <p>
            Experience Level:
            <strong>${experience}</strong>
        </p>
    `;
});