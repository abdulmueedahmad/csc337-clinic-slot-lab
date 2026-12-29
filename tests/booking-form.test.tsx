import {render,screen,fireEvent} from '@testing-library/react';
import {BookingForm} from '@/components/BookingForm';
test('empty appointment selection displays validation without submitting',()=>{const onBook=jest.fn();render(<BookingForm slots={[]} onBook={onBook}/>);fireEvent.click(screen.getByRole('button',{name:'Book appointment'}));expect(screen.getByRole('alert')).toHaveTextContent('Choose a clinic slot.');expect(onBook).not.toHaveBeenCalled();});
