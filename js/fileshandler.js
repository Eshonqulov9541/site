const existingFiles = new Map([
    ['2222-1468-d106-09c3-0bd8-6084-1957', '1234'],
    ['3747-926a-983c-960b-8ed4-2340-2153', '9386'],
    ['8636-6348-9474-5578-3332-3335-8889', '8625'],
    ['1592-9168-C697-B4df-52f1-2895-1937', '9282'],
    ['2412-8267-a589-b2cf-31c2-6434-5034', '4166'],
    ['7145-206a-c785-9a3f-5f30-3943-5837', '3269'],
    ['2136-326a-ca08-b0a3-2661-5425-5000', '2177'],
    ['8636-6248-9574-5578-9342-3235-3887', '6414'],
    ['8531-2340-7256-9803-f3a2-1035-2885', '2317'],
    ['9864-716a-dc7a-dbdf-86a1-9952-2937', '4211'],
    ['5071-526a-eab1-c5e5-5403-9514-6798', '9899'],
    ['4171-526a-eab1-c5e5-5403-9514-5904', '2597'],
    ['8081-276b-0fdb-dece-65c4-2299-0236', '3777'],
    ['7081-276b-0fdb-dece-65c4-2299-1101', '3747'],
]);
function checkInput(lang, errorStr) {
    const input = document.getElementById('file-guid');
    const helpBlock = document.querySelector('.help-block');
    const value = input.value.trim();
    const regex = /^[A-Za-z0-9]{4}-[A-Za-z0-9]{4}-[A-Za-z0-9]{4}-[A-Za-z0-9]{4}-[A-Za-z0-9]{4}-[A-Za-z0-9]{4}-[A-Za-z0-9]{4}$/;

    if (regex.test(value)) {
        helpBlock.textContent = '';

        if (existingFiles.has(value)) {
            window.location.href = `${lang}/file/download.html?guid=${value}`;
        } else {
            window.location.href = `${lang}/site/error.html`;
        }

    } else {
        helpBlock.textContent = errorStr;
    }
}

function downloadChangeLanguage(lang) {
    const urlParams = new URLSearchParams(window.location.search);
    const guid = urlParams.get('guid')
    window.location.href = `../../${lang}/file/download.html?guid=${guid}`;
}

function handlePinCode(input) {
    input.value = input.value.replace(/\D/g, '');
}

function checkPinCodeInput() {
    const input = document.getElementById('repopinmodel-pin_code');
    const helpBlock = document.querySelector('.help-block');
    const pincodeError = document.getElementById('pincode-error')

    const value = input.value.trim();

    const urlParams = new URLSearchParams(window.location.search);
    const guid = urlParams.get('guid');

    if (value.length === 0) {
        pincodeError.classList.add('has-error');
        helpBlock.textContent = 'Необходимо заполнить «ПИН код».';
        return;
    }

    if (value.length < 4) {
        pincodeError.classList.add('has-error');
        helpBlock.textContent = 'Неправильный ПИН код';
        return;
    }

    if (existingFiles.get(guid) !== value) {
        pincodeError.classList.add('has-error');
        helpBlock.textContent = 'Неправильный ПИН код';
        return;
    }

    helpBlock.textContent = '';
    pincodeError.classList.remove('has-error');


    const link = document.createElement('a');
    link.href = `../../files/${guid}.pdf`;
    link.target = '_blank'

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
