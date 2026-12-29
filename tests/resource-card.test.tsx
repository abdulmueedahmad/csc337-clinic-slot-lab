import {render,screen} from '@testing-library/react';
import {ResourceCard} from '@/components/ResourceCard';
import {slots} from '@/lib/domain';
test('resource card displays availability, then taken state',()=>{const {rerender}=render(<ResourceCard slot={slots[0]}/>);expect(screen.getByText('Available')).toBeInTheDocument();rerender(<ResourceCard slot={{...slots[0],available:false}}/>);expect(screen.getByText('Taken')).toBeInTheDocument();});
