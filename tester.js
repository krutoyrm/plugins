/* Independent SISI loader. Does not change Lampa settings. */
(function () {
    'use strict';
    var flag = 'sisi_fixed_109_172_87_190';
    if (window[flag]) return;
    window[flag] = true;
    function start() {
        try {
            Lampa.Platform.tv();
            Lampa.Utils.putScriptAsync(['http://109.172.87.190:9118/sisi.js'], function () {});
        } catch (error) {
            window[flag] = false;
            Lampa.Noty.show('Не удалось запустить загрузчик SISI');
        }
    }
    if (window.appready) start();
    else Lampa.Listener.follow('app', function (event) {
        if (event.type === 'ready' && !window[flag + '_ready']) {
            window[flag + '_ready'] = true;
            start();
        }
    });
}());
