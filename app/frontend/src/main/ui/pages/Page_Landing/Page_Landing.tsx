/*
 * Copyright (C) 2020 Adam van der Kruk aka TacB0sS
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/LICENSE-2.0
 */
import {AppPageV2, LL_V_L, TS_Button} from '@nu-art/thunder-widgets';
import {ModuleFE_Routing} from '@nu-art/thunder-routing';
import './Page_Landing.scss';
import {Route_DevPage} from '../Page_Dev/route.js';

export class Page_Landing
	extends AppPageV2 {

	constructor(p: any) {
		super(p, 'Thunderstorm bootstrap');
	}

	render() {
		return <LL_V_L id={'landing-page'}>
			<div className={'landing-page__message'}>Hello world</div>
			<TS_Button onClick={() => ModuleFE_Routing.goToRoute(Route_DevPage)}>Dev</TS_Button>
		</LL_V_L>;
	}
}
