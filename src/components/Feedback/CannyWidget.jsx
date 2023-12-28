import React, { useEffect } from 'react';
import '@styles/feedback/cannyWidget.module.scss';

const BoardToken = '15a53413-5f1d-c9ea-839f-88f766d7d923';

export const CannyWidget = () => {
  useEffect(() => {
    (function (w, d, i, s) {
      function l() {
        if (!d.getElementById(i)) {
          var f = d.getElementsByTagName(s)[0],
            e = d.createElement(s);
          (e.type = 'text/javascript'),
            (e.async = !0),
            (e.src = 'https://canny.io/sdk.js'),
            f.parentNode.insertBefore(e, f);
        }
      }
      if ('function' != typeof w.Canny) {
        var c = function () {
          c.q.push(arguments);
        };
        (c.q = []),
          (w.Canny = c),
          'complete' === d.readyState
            ? l()
            : w.attachEvent
            ? w.attachEvent('onload', l)
            : w.addEventListener('load', l, !1);
      }
    })(window, document, 'canny-jssdk', 'script');
    Canny('render', {
      boardToken: BoardToken,
      basePath: '/feedback',
      ssoToken: null,
      theme: 'light'
    });
    /*
    setTimeout(() => {
        const cannyIFrame = window.frames["canny-iframe"];
        if (cannyIFrame) {
            let cannyIFrameDocument = cannyIFrame.contentWindow?.document || cannyIFrame.contentDocument;
            if(!cannyIFrameDocument && cannyIFrame) {
                cannyIFrameDocument = cannyIFrame.window.document
            }
        console.log(cannyIFrameDocument);
        }
    }, 5000)
    */
  }, []);

  return (
    <section className="canny-widget__wrapper">
      <div data-canny className="canny-widget-iframe-container" />
    </section>
  );
};
