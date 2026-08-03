import React, { useEffect, useRef } from 'react';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useParams } from 'react-router-dom';

const Room = () => {
  const { id } = useParams();
  const meetingContainerRef = useRef(null);

  useEffect(() => {
    const myMeeting = async () => {
      const appID = 1662668334;
      const serverSecret = 'ead0179cabc3af3a89fb4f10c13dbae7';

      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        id,
        Date.now().toString(),
        'Divyansh'
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);

      zp.joinRoom({
        container: meetingContainerRef.current,

        sharedLinks: [
          {
            name: 'Personal link',
            url: `http://localhost:5174/room/${id}`,
          },
        ],

        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
      });
    };

    myMeeting();
  }, [id]);

  return (
    <div
      className="myCallContainer"
      ref={meetingContainerRef}
      style={{
        width: '100vw',
        height: '100vh',
      }}
    />
  );
};

export default Room;