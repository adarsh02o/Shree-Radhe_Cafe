import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

export default function AdminRoute({ children }) {
    const navigate = useNavigate();
    const [authorized, setAuthorized] = useState(false);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        async function checkAuth() {
            // Check Supabase session first
            const { data } = await supabase.auth.getSession();
            if (data?.session) {
                setAuthorized(true);
                setChecking(false);
                return;
            }

            // Fallback: check sessionStorage flag (used for hardcoded-credential login)
            if (sessionStorage.getItem('adminLoggedIn') === 'true') {
                setAuthorized(true);
                setChecking(false);
                return;
            }

            // Not authenticated — redirect to login
            navigate('/admin', { replace: true });
        }

        checkAuth();
    }, [navigate]);

    if (checking) {
        return null;
    }

    return authorized ? children : null;
}
