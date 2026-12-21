import React from 'react';
import { addons, types, useParameter } from 'storybook/manager-api';

import { Panel } from './components/Panel';
import { Tool } from './components/Tool';
import { ADDON_ID, PANEL_ID, TOOL_ID } from './constants';

addons.register(ADDON_ID, (api) => {
  addons.add(TOOL_ID, {
    type: types.TOOL,
    title: 'Open documentation',
    match: ({ viewMode }) => !!viewMode?.match(/^(story)$/),
    render: () => {
      const documentationUrl = useParameter<string | undefined>('documentationUrl', undefined);
      return (
        documentationUrl && (
          <Tool
            api={api}
            url={documentationUrl}
          />
        )
      );
    },
  });

  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: 'Vue models',
    match: ({ viewMode }) => viewMode === 'story',
    render: ({ active }) => <Panel active={active} />,
  });
});
