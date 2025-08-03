text = document.querySelector('#terminal-text');
output = document.querySelector('#terminal-output');

code = '';

window.addEventListener('keydown', function(e) {
    pattern = /^.$/;

    if(e.key == 'Backspace') code = code.slice(0, -1);

    else if(e.key == 'Enter') {
        if(code == 'INIT DUMP') PrintToConsole([
                '14% [=xxxxxx] Compiling Information<br>', 
                '28% [==xxxxx] Designating Files 0/52<br>',
                '42% [===xxxx] Designating Files 34/52<br>', 
                '57% [====xxx] Finished Designating Files<br>',
                '71% [=====xx] Calculating Hashes 0/52<br>', 
                '85% [======x] Calculating Hashes 46/52<br>',
                '100% [=======] Calculated Hashes<br>', 
                'Dump Completed, Redirecting to Compiled Data<br>',
                '<span class="terminal-prompt-user">user@terminal:</span><span class="terminal-prompt-location">~</span><span class="terminal-prompt-bling">$&nbsp;</span>',
            ], 
            'Databank Dump Initiated...<br>', 
            'https://turtlehelm.github.io/site-archive/databank'
        )

        else if(code == 'BACKTRACK V1') PrintToConsole([
                '20% Engaging Tachyon Compressor<br>', 
                '40% Securing Seals<br>',
                '60% Searching For Time Period...<br>',
                `80% Time Period Found, Helm Labs V1 2021<br>`,
                '100% Time Travel Drive Engaged!<br>', 
            ], 
            '0% Initiating Time Travel Drive...<br>', 
            'https://turtlehelm.github.io/site-archive/v1'
        );

        else if(code == 'BACKTRACK V2') PrintToConsole([
                '20% Engaging Tachyon Compressor<br>', 
                '40% Securing Seals<br>',
                '60% Searching For Time Period...<br>',
                `80% Time Period Found, Helm Labs V2 2022<br>`,
                '100% Time Travel Drive Engaged!<br>', 
            ], 
            '0% Initiating Time Travel Drive...<br>', 
            'https://turtlehelm.github.io/site-archive/v2'
        );

        else if(code == 'AH_COMPSCI') PrintToConsole([
                'Awaiting Code 200 From Server...<br>',
                'Redirecting...<br>'
            ], 
            
            'Initiating Learning Console...<br>', 
            'https://turtlehelm.github.io/learning'
        );
    }

    else if(pattern.test(e.key)) { code = (code+e.key); }

    text.innerHTML = code;
}, false);

function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms || 1000)); }

async function PrintToConsole(txtArr, initTxt, link) {
    this.window.removeEventListener('keydown', arguments.callee);
    document.querySelector('#terminal-prompt-cursor').style.animation = 'none';

    output.innerHTML = initTxt;

    for(i = 0; i < txtArr.length; i++) {
        await sleep(2000);
        output.innerHTML = output.innerHTML + txtArr[i];
    }

    await sleep(2000);
    window.location.href = link;
}